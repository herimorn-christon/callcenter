-- Call Center Management System Database Schema

-- Users/Agents Table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'supervisor', 'agent')),
  status VARCHAR(20) DEFAULT 'offline' CHECK (status IN ('online', 'offline', 'busy', 'break')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Skills Table
CREATE TABLE IF NOT EXISTS skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- User Skills (Many-to-Many)
CREATE TABLE IF NOT EXISTS user_skills (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  proficiency INTEGER DEFAULT 1 CHECK (proficiency BETWEEN 1 AND 5),
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (user_id, skill_id)
);

-- Queues Table
CREATE TABLE IF NOT EXISTS queues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  strategy VARCHAR(50) DEFAULT 'round-robin' CHECK (strategy IN ('round-robin', 'least-recent', 'fewest-calls', 'skills-based')),
  max_wait_time INTEGER DEFAULT 300, -- in seconds
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Queue Membership (Many-to-Many)
CREATE TABLE IF NOT EXISTS queue_members (
  queue_id UUID REFERENCES queues(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  priority INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (queue_id, user_id)
);

-- Customers Table
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100),
  phone_number VARCHAR(20) NOT NULL UNIQUE,
  email VARCHAR(100) UNIQUE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Customer Tags (Many-to-Many)
CREATE TABLE IF NOT EXISTS customer_tags (
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  tag VARCHAR(50) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (customer_id, tag)
);

-- Calls Table
CREATE TABLE IF NOT EXISTS calls (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  caller_id UUID REFERENCES customers(id),
  caller_number VARCHAR(20) NOT NULL,
  caller_name VARCHAR(100),
  agent_id UUID REFERENCES users(id),
  queue_id UUID REFERENCES queues(id),
  status VARCHAR(20) NOT NULL CHECK (status IN ('waiting', 'in-progress', 'completed', 'abandoned')),
  start_time TIMESTAMPTZ NOT NULL DEFAULT now(),
  answer_time TIMESTAMPTZ,
  end_time TIMESTAMPTZ,
  duration INTEGER, -- in seconds
  wait_time INTEGER, -- in seconds
  recording_url TEXT,
  notes TEXT,
  sentiment_score NUMERIC(3,2), -- -1.00 to 1.00
  transcription TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Call Tags (Many-to-Many)
CREATE TABLE IF NOT EXISTS call_tags (
  call_id UUID REFERENCES calls(id) ON DELETE CASCADE,
  tag VARCHAR(50) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (call_id, tag)
);

-- Agent Metrics Table
CREATE TABLE IF NOT EXISTS agent_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id UUID REFERENCES users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  calls_handled INTEGER DEFAULT 0,
  avg_call_duration NUMERIC(10,2) DEFAULT 0, -- in seconds
  calls_abandoned INTEGER DEFAULT 0,
  avg_wait_time NUMERIC(10,2) DEFAULT 0, -- in seconds
  customer_satisfaction_score NUMERIC(3,2), -- 0.00 to 5.00
  total_talk_time INTEGER DEFAULT 0, -- in seconds
  total_idle_time INTEGER DEFAULT 0, -- in seconds
  login_time TIMESTAMPTZ,
  logout_time TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (agent_id, date)
);

-- Queue Metrics Table
CREATE TABLE IF NOT EXISTS queue_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  queue_id UUID REFERENCES queues(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  total_calls INTEGER DEFAULT 0,
  answered_calls INTEGER DEFAULT 0,
  abandoned_calls INTEGER DEFAULT 0,
  avg_wait_time NUMERIC(10,2) DEFAULT 0, -- in seconds
  avg_handle_time NUMERIC(10,2) DEFAULT 0, -- in seconds
  service_level_percentage NUMERIC(5,2) DEFAULT 0, -- percentage of calls answered within SLA
  max_wait_time INTEGER DEFAULT 0, -- in seconds
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (queue_id, date)
);

-- AI Predictions Table
CREATE TABLE IF NOT EXISTS ai_predictions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prediction_date DATE NOT NULL,
  prediction_type VARCHAR(50) NOT NULL, -- 'call_volume', 'staffing_needs', etc.
  predicted_value NUMERIC(10,2) NOT NULL,
  confidence_min NUMERIC(10,2),
  confidence_max NUMERIC(10,2),
  confidence_score NUMERIC(3,2), -- 0.00 to 1.00
  actual_value NUMERIC(10,2),
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE (prediction_date, prediction_type)
);

-- Asterisk Configuration Table
CREATE TABLE IF NOT EXISTS asterisk_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  host VARCHAR(100) NOT NULL,
  port INTEGER NOT NULL,
  username VARCHAR(50) NOT NULL,
  password VARCHAR(100) NOT NULL,
  context VARCHAR(50) DEFAULT 'from-internal',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_calls_status ON calls(status);
CREATE INDEX IF NOT EXISTS idx_calls_start_time ON calls(start_time);
CREATE INDEX IF NOT EXISTS idx_calls_agent_id ON calls(agent_id);
CREATE INDEX IF NOT EXISTS idx_calls_queue_id ON calls(queue_id);
CREATE INDEX IF NOT EXISTS idx_agent_metrics_date ON agent_metrics(date);
CREATE INDEX IF NOT EXISTS idx_queue_metrics_date ON queue_metrics(date);
CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);