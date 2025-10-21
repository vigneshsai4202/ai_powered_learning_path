import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, CheckCircle, XCircle, Brain } from 'lucide-react'
import AIFeedbackModal from './AIFeedbackModal'

const QuizModal = ({ isOpen, onClose, topic }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [showAIFeedback, setShowAIFeedback] = useState(false)
  const [quizComplete, setQuizComplete] = useState(false)

  // Mock quiz data
  const quiz = {
    questions: [
      {
        id: 1,
        question: "What is the primary goal of supervised learning?",
        options: [
          "To find hidden patterns in data",
          "To predict outcomes based on labeled training data",
          "To reduce the dimensionality of data",
          "To cluster similar data points"
        ],
        correct: 1,
        explanation: "Supervised learning uses labeled training data to learn patterns and make predictions on new, unseen data."
      },
      {
        id: 2,
        question: "Which algorithm is commonly used for classification tasks?",
        options: [
          "K-means clustering",
          "Principal Component Analysis",
          "Random Forest",
          "DBSCAN"
        ],
        correct: 2,
        explanation: "Random Forest is a popular ensemble method used for both classification and regression tasks."
      },
      {
        id: 3,
        question: "What does overfitting mean in machine learning?",
        options: [
          "The model performs well on training data but poorly on test data",
          "The model performs poorly on both training and test data",
          "The model is too simple to capture patterns",
          "The model has too few parameters"
        ],
        correct: 0,
        explanation: "Overfitting occurs when a model learns the training data too well, including noise, making it perform poorly on new data."
      }
    ]
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswers({})
    setShowResults(false)
    setQuizComplete(false)
  }

  useEffect(() => {
    if (isOpen) {
      resetQuiz()
    }
  }, [isOpen])

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: answerIndex
    })
  }

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
      setQuizComplete(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateScore = () => {
    let correct = 0
    quiz.questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correct) {
        correct++
      }
    })
    return Math.round((correct / quiz.questions.length) * 100)
  }

  const handleSubmit = () => {
    const score = calculateScore()
    if (score >= 80) {
      setShowAIFeedback(true)
    }
    setShowResults(true)
  }

  if (!isOpen || !topic) return null

  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100
  const score = calculateScore()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-8 lg:inset-16 glass rounded-3xl z-50 overflow-hidden"
          >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div>
                  <h2 className="text-2xl font-display font-bold">{topic.title} Quiz</h2>
                  <p className="text-gray-400">Test your knowledge</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg glass hover:bg-white/20 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Progress Bar */}
              <div className="px-6 py-4 border-b border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">
                    Question {currentQuestion + 1} of {quiz.questions.length}
                  </span>
                  <span className="text-sm text-gray-400">{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="bg-gradient-to-r from-primary to-cyan h-2 rounded-full"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-6 overflow-y-auto">
                {!showResults ? (
                  <motion.div
                    key={currentQuestion}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="h-full flex flex-col"
                  >
                    <h3 className="text-xl font-semibold mb-8">
                      {quiz.questions[currentQuestion].question}
                    </h3>

                    <div className="space-y-4 flex-1">
                      {quiz.questions[currentQuestion].options.map((option, index) => (
                        <motion.button
                          key={index}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleAnswerSelect(index)}
                          className={`w-full p-4 rounded-2xl text-left transition-all ${
                            selectedAnswers[currentQuestion] === index
                              ? 'bg-primary/20 border-2 border-primary'
                              : 'glass border border-white/20 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center">
                            <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${
                              selectedAnswers[currentQuestion] === index
                                ? 'border-primary bg-primary'
                                : 'border-gray-400'
                            }`}>
                              {selectedAnswers[currentQuestion] === index && (
                                <div className="w-2 h-2 bg-white rounded-full" />
                              )}
                            </div>
                            <span>{option}</span>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                  >
                    <div className="mb-8">
                      <div className={`w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center ${
                        score >= 80 ? 'bg-success/20' : 'bg-warning/20'
                      }`}>
                        {score >= 80 ? (
                          <CheckCircle className="text-success" size={48} />
                        ) : (
                          <XCircle className="text-warning" size={48} />
                        )}
                      </div>
                      <h3 className="text-3xl font-bold mb-2">
                        {score >= 80 ? 'Excellent!' : 'Good Effort!'}
                      </h3>
                      <p className="text-xl text-gray-400">
                        You scored {score}% ({quiz.questions.filter((_, i) => selectedAnswers[i] === quiz.questions[i].correct).length}/{quiz.questions.length})
                      </p>
                    </div>

                    {/* Mastery Breakdown */}
                    <div className="glass rounded-2xl p-6 mb-8">
                      <h4 className="text-lg font-semibold mb-4">Mastery Calculation</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>Quiz Score</span>
                          <span className="font-medium">{score}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Previous Mastery</span>
                          <span className="font-medium">{topic.progress}%</span>
                        </div>
                        <div className="border-t border-white/10 pt-3 flex justify-between font-bold">
                          <span>New Mastery Level</span>
                          <span className="text-primary">
                            {Math.min(100, Math.round((topic.progress + score) / 2))}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Question Review */}
                    <div className="space-y-4 text-left">
                      {quiz.questions.map((question, index) => {
                        const isCorrect = selectedAnswers[index] === question.correct
                        return (
                          <div key={index} className="glass rounded-2xl p-4">
                            <div className="flex items-start space-x-3">
                              {isCorrect ? (
                                <CheckCircle className="text-success mt-1" size={20} />
                              ) : (
                                <XCircle className="text-red-400 mt-1" size={20} />
                              )}
                              <div className="flex-1">
                                <p className="font-medium mb-2">{question.question}</p>
                                <p className="text-sm text-gray-400">{question.explanation}</p>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-white/10">
                {!showResults ? (
                  <div className="flex justify-between">
                    <button
                      onClick={handlePrevious}
                      disabled={currentQuestion === 0}
                      className="btn-secondary px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      <ChevronLeft size={20} className="mr-2" />
                      Previous
                    </button>
                    
                    <button
                      onClick={currentQuestion === quiz.questions.length - 1 ? handleSubmit : handleNext}
                      disabled={selectedAnswers[currentQuestion] === undefined}
                      className="btn-primary px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      {currentQuestion === quiz.questions.length - 1 ? 'Submit' : 'Next'}
                      {currentQuestion !== quiz.questions.length - 1 && (
                        <ChevronRight size={20} className="ml-2" />
                      )}
                    </button>
                  </div>
                ) : (
                  <div className="flex justify-center space-x-4">
                    <button
                      onClick={resetQuiz}
                      className="btn-secondary px-6 py-3"
                    >
                      Retake Quiz
                    </button>
                    <button
                      onClick={onClose}
                      className="btn-primary px-6 py-3"
                    >
                      Continue Learning
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* AI Feedback Modal */}
          <AIFeedbackModal
            isOpen={showAIFeedback}
            onClose={() => setShowAIFeedback(false)}
            score={score}
            topic={topic}
          />
        </>
      )}
    </AnimatePresence>
  )
}

export default QuizModal