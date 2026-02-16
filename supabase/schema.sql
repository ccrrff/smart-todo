-- Smart TODO 앱 스키마

-- todos 테이블
CREATE TABLE IF NOT EXISTS todos (
  id TEXT PRIMARY KEY,
  text TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'etc',
  sub_category TEXT,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  due_date TIMESTAMPTZ,
  user_id UUID DEFAULT auth.uid()
);

-- 마이그레이션: completed_at, sub_category 추가
-- 기존 테이블에 컬럼 추가 (이미 테이블이 있는 경우)
ALTER TABLE todos ADD COLUMN IF NOT EXISTS completed_at TIMESTAMPTZ;
ALTER TABLE todos ADD COLUMN IF NOT EXISTS sub_category TEXT;

-- RLS (Row Level Security) 활성화
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

-- 모든 사용자 접근 허용 (인증 없이 사용 가능하도록)
-- 실제 프로덕션에서는 auth.uid() 기반 정책을 사용하세요
CREATE POLICY "Allow all access" ON todos
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- 인덱스
CREATE INDEX IF NOT EXISTS idx_todos_category ON todos(category);
CREATE INDEX IF NOT EXISTS idx_todos_due_date ON todos(due_date);
CREATE INDEX IF NOT EXISTS idx_todos_created_at ON todos(created_at DESC);
