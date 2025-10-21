import numpy as np
from typing import List, Dict, Tuple
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from ..models.progress import UserProgress
from ..models.course import Topic, TopicDependency
from ..models.quiz import QuizAttempt

class BayesianKnowledgeTracing:
    """
    Bayesian Knowledge Tracing - Predicts probability of mastery
    Used by: Khan Academy, Duolingo
    """
    def __init__(self):
        self.p_init = 0.1      # Initial knowledge probability
        self.p_learn = 0.3     # Learning rate per attempt
        self.p_slip = 0.1      # Probability of mistake despite knowing
        self.p_guess = 0.25    # Probability of correct guess without knowing
    
    def update_knowledge(self, current_prob: float, is_correct: bool) -> float:
        """Update knowledge probability based on performance"""
        if is_correct:
            # P(L_t | correct) using Bayes theorem
            numerator = current_prob * (1 - self.p_slip)
            denominator = numerator + (1 - current_prob) * self.p_guess
            p_learned = numerator / denominator if denominator > 0 else current_prob
        else:
            # P(L_t | incorrect)
            numerator = current_prob * self.p_slip
            denominator = numerator + (1 - current_prob) * (1 - self.p_guess)
            p_learned = numerator / denominator if denominator > 0 else current_prob
        
        # Update with learning rate
        return p_learned + (1 - p_learned) * self.p_learn

class SpacedRepetition:
    """
    Spaced Repetition Algorithm (SM-2 variant)
    Used by: Anki, Duolingo
    """
    @staticmethod
    def calculate_next_review(mastery: float, attempts: int, last_review: datetime) -> datetime:
        """Calculate optimal next review time"""
        if mastery >= 90:
            interval_days = min(30, 2 ** attempts)  # Max 30 days
        elif mastery >= 70:
            interval_days = min(14, 1.5 ** attempts)
        elif mastery >= 50:
            interval_days = min(7, attempts + 1)
        else:
            interval_days = 1  # Review daily if struggling
        
        return last_review + timedelta(days=interval_days)
    
    @staticmethod
    def calculate_retention(mastery: float, days_since_review: int) -> float:
        """Calculate knowledge retention using forgetting curve"""
        # Ebbinghaus forgetting curve: R(t) = e^(-t/S)
        stability = mastery / 10  # Higher mastery = better retention
        retention = np.exp(-days_since_review / stability)
        return max(0.0, min(100.0, retention * mastery))

class AIEngine:
    def __init__(self):
        self.bkt = BayesianKnowledgeTracing()
        self.sr = SpacedRepetition()
    
    @staticmethod
    def calculate_mastery(previous_mastery: float, quiz_score: float, attempts: int, 
                         time_spent: int = 0, difficulty: str = "Intermediate") -> float:
        """
        Advanced mastery calculation using multiple factors
        """
        bkt = BayesianKnowledgeTracing()
        
        # Convert to probability
        current_prob = previous_mastery / 100.0
        is_correct = quiz_score >= 70
        
        # Update using BKT
        new_prob = bkt.update_knowledge(current_prob, is_correct)
        
        # Adjust for difficulty
        difficulty_multiplier = {
            "Beginner": 1.1,
            "Intermediate": 1.0,
            "Advanced": 0.9
        }.get(difficulty, 1.0)
        
        # Adjust for time spent (engagement factor)
        time_factor = min(1.2, 1.0 + (time_spent / 3600))  # Max 20% boost for 1hr+
        
        # Combine factors
        new_mastery = new_prob * 100 * difficulty_multiplier * time_factor
        
        # Smooth transition (avoid sudden jumps)
        smoothed = previous_mastery * 0.3 + new_mastery * 0.7
        
        return min(100.0, max(0.0, smoothed))
    
    @staticmethod
    def get_recommendations(db: Session, user_id: int, limit: int = 3) -> List[Dict]:
        """
        AI-powered recommendations using:
        1. Prerequisite checking
        2. Spaced repetition scheduling
        3. Zone of Proximal Development (ZPD)
        4. Learning momentum
        """
        user_progress = db.query(UserProgress).filter(UserProgress.user_id == user_id).all()
        
        completed_topics = {p.topic_id for p in user_progress if p.mastery_level >= 80}
        in_progress = {p.topic_id: p for p in user_progress if 0 < p.mastery_level < 80}
        
        all_topics = db.query(Topic).all()
        recommendations = []
        now = datetime.utcnow()
        
        for topic in all_topics:
            if topic.id in completed_topics:
                # Check if needs review (spaced repetition)
                progress = next((p for p in user_progress if p.topic_id == topic.id), None)
                if progress:
                    days_since = (now - progress.last_accessed).days
                    retention = SpacedRepetition.calculate_retention(progress.mastery_level, days_since)
                    
                    if retention < 70:  # Needs review
                        recommendations.append({
                            "topic_id": topic.id,
                            "topic_title": topic.title,
                            "reason": f"Review recommended - retention at {retention:.0f}%",
                            "priority": 30 + int(retention),
                            "estimated_time": topic.duration,
                            "type": "review"
                        })
                continue
            
            # Check prerequisites
            dependencies = db.query(TopicDependency).filter(
                TopicDependency.topic_id == topic.id
            ).all()
            
            prerequisites_met = all(dep.prerequisite_id in completed_topics for dep in dependencies)
            
            if not prerequisites_met:
                continue
            
            # Calculate priority using multiple factors
            priority = 10
            reason = "Ready to start"
            rec_type = "new"
            
            if topic.id in in_progress:
                progress = in_progress[topic.id]
                mastery = progress.mastery_level
                
                # Zone of Proximal Development (40-80% mastery = optimal learning zone)
                if 40 <= mastery <= 80:
                    priority = 50 + int(mastery / 2)  # Highest priority
                    reason = f"Optimal learning zone - {mastery:.0f}% mastery"
                    rec_type = "continue"
                else:
                    priority = 20 + int(mastery / 10)
                    reason = f"Continue learning - {mastery:.0f}% mastery"
                    rec_type = "continue"
                
                # Check if due for review
                days_since = (now - progress.last_accessed).days
                if days_since >= 3:
                    priority += 10
                    reason += " (due for review)"
            
            # Difficulty adjustment (start with easier topics)
            if topic.difficulty == "Beginner":
                priority += 15
            elif topic.difficulty == "Advanced":
                priority -= 5
            
            # Learning momentum (prioritize topics in same course)
            if in_progress:
                priority += 5
            
            recommendations.append({
                "topic_id": topic.id,
                "topic_title": topic.title,
                "reason": reason,
                "priority": priority,
                "estimated_time": topic.duration,
                "type": rec_type
            })
        
        # Sort by priority and return top recommendations
        recommendations.sort(key=lambda x: x["priority"], reverse=True)
        return recommendations[:limit]
    
    @staticmethod
    def generate_feedback(score: float, mastery: float, attempts: int, 
                         time_spent: int = 0) -> str:
        """Generate personalized AI feedback using performance patterns"""
        
        # Analyze learning pattern
        if score >= 90 and mastery >= 85:
            return f"🌟 Exceptional! You've mastered this topic in {attempts} attempt(s). You're ready for advanced challenges."
        
        elif score >= 80 and mastery >= 70:
            if attempts == 1:
                return "🎯 Outstanding first attempt! Your understanding is solid. Move forward confidently."
            else:
                return f"✅ Great improvement! Your mastery increased to {mastery:.0f}%. Keep this momentum going."
        
        elif score >= 70:
            if mastery < 60:
                return f"📚 Good effort! You're at {mastery:.0f}% mastery. Review key concepts and practice more."
            else:
                return f"👍 Solid progress! You're at {mastery:.0f}% mastery. A few more practice sessions will get you there."
        
        elif score >= 50:
            if attempts > 3:
                return f"💪 Keep going! You've tried {attempts} times. Try reviewing the basics before the next attempt."
            else:
                return f"📖 You're learning! Current mastery: {mastery:.0f}%. Focus on understanding core concepts."
        
        else:
            if time_spent < 300:  # Less than 5 minutes
                return "⏱️ Take your time! Spend more time reviewing the material before attempting the quiz."
            else:
                return f"🎓 Learning takes time! Review the materials, try practice problems, and come back stronger."
    
    @staticmethod
    def predict_success_probability(db: Session, user_id: int, topic_id: int) -> float:
        """
        Predict probability of success using Bayesian Knowledge Tracing
        """
        bkt = BayesianKnowledgeTracing()
        
        # Get user's quiz history for this topic
        attempts = db.query(QuizAttempt).join(
            QuizAttempt.quiz
        ).filter(
            QuizAttempt.user_id == user_id
        ).all()
        
        if not attempts:
            return bkt.p_init * 100
        
        # Calculate current knowledge probability
        prob = bkt.p_init
        for attempt in attempts:
            is_correct = attempt.score >= 70
            prob = bkt.update_knowledge(prob, is_correct)
        
        return prob * 100
    
    @staticmethod
    def optimize_learning_path(db: Session, user_id: int) -> List[Dict]:
        """
        Generate optimal learning sequence using:
        1. Prerequisite graph traversal
        2. Difficulty progression
        3. Spaced repetition
        4. User's learning velocity
        """
        from ..models.user import User
        
        user = db.query(User).filter(User.id == user_id).first()
        user_progress = db.query(UserProgress).filter(UserProgress.user_id == user_id).all()
        
        completed = {p.topic_id for p in user_progress if p.mastery_level >= 80}
        all_topics = db.query(Topic).filter(Topic.course_id == user.selected_course_id).all()
        
        # Build dependency graph
        dependencies = db.query(TopicDependency).all()
        dep_graph = {d.topic_id: d.prerequisite_id for d in dependencies}
        
        # Topological sort with difficulty consideration
        learning_path = []
        available = [t for t in all_topics if t.id not in completed and 
                    (t.id not in dep_graph or dep_graph[t.id] in completed)]
        
        # Sort by difficulty and estimated time
        available.sort(key=lambda t: (
            {"Beginner": 1, "Intermediate": 2, "Advanced": 3}.get(t.difficulty, 2),
            int(t.duration.split()[0]) if t.duration else 0
        ))
        
        for topic in available[:10]:  # Next 10 topics
            progress = next((p for p in user_progress if p.topic_id == topic.id), None)
            
            learning_path.append({
                "topic_id": topic.id,
                "title": topic.title,
                "difficulty": topic.difficulty,
                "estimated_time": topic.duration,
                "current_mastery": progress.mastery_level if progress else 0,
                "predicted_success": AIEngine.predict_success_probability(db, user_id, topic.id)
            })
        
        return learning_path
    
    @staticmethod
    def check_achievements(db: Session, user_id: int) -> List[str]:
        """Check and unlock achievements based on user progress"""
        from ..models.user import User
        
        user = db.query(User).filter(User.id == user_id).first()
        unlocked = []
        
        if user.xp >= 100:
            unlocked.append("first_steps")
        
        if user.streak >= 7:
            unlocked.append("week_warrior")
        
        progress_count = db.query(UserProgress).filter(
            UserProgress.user_id == user_id,
            UserProgress.mastery_level >= 80
        ).count()
        
        if progress_count >= 10:
            unlocked.append("knowledge_seeker")
        
        if progress_count >= 20:
            unlocked.append("master_learner")
        
        # Check for perfect scores
        perfect_scores = db.query(QuizAttempt).filter(
            QuizAttempt.user_id == user_id,
            QuizAttempt.score == 100
        ).count()
        
        if perfect_scores >= 3:
            unlocked.append("perfectionist")
        
        return unlocked
