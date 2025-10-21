from app.core.database import engine
from sqlalchemy import text

with engine.connect() as conn:
    try:
        conn.execute(text('ALTER TABLE users ADD COLUMN learning_mode VARCHAR DEFAULT "ai-generated"'))
        conn.commit()
        print('Added learning_mode column to users table')
    except Exception as e:
        if 'duplicate column name' in str(e).lower():
            print('learning_mode column already exists')
        else:
            print(f'Error: {e}')
