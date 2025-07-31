CREATE TABLE payments (
  id SERIAL PRIMARY KEY,
  stripe_event_id TEXT,
  amount INT,
  status TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
