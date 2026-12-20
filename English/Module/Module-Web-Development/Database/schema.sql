-- Drop the practice table first so this script can be re-run cleanly
DROP TABLE IF EXISTS services;

CREATE TABLE services (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  is_available INTEGER NOT NULL DEFAULT 1
);

INSERT INTO services (name, description, is_available) VALUES
  ('Practical Lab Rooms', 'Scheduled computer laboratory rooms for student coursework.', 1),
  ('Consultation Hours', 'Q&A and advisory sessions hosted by laboratory assistants.', 1);

SELECT id, name, description
FROM services
WHERE is_available = 1;
