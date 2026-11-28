-- Portfolio site inbox: contact messages and feedback, written only by the site's server (sk_ key).
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(120) NOT NULL,
  email VARCHAR(200) NOT NULL,
  subject VARCHAR(200),
  message TEXT NOT NULL CHECK (char_length(message) <= 5000),
  project_slug VARCHAR(80),
  project_title VARCHAR(200),
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS contact_messages_created_idx ON contact_messages (created_at DESC);

CREATE TABLE IF NOT EXISTS feedbacks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_name VARCHAR(120),
  user_email VARCHAR(200),
  rating INT NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NOT NULL CHECK (char_length(comment) <= 3000),
  page_url VARCHAR(300),
  project_slug VARCHAR(80),
  project_title VARCHAR(200),
  is_approved BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS feedbacks_created_idx ON feedbacks (created_at DESC);
