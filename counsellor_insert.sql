INSERT INTO counsellors (
  name, experience, degree, specializations, available_weekdays,
  available_weekends, session_duration, hourly_rate, bio, is_active
)
VALUES (
  'Dr. Sarah Johnson',
  8,
  'PhD in Clinical Psychology',
  '["Anxiety", "Depression", "CBT"]'::jsonb,
  '["Monday", "Tuesday", "Wednesday", "Thursday"]'::jsonb,
  true,
  60,
  120.00,
  'Dr. Sarah Johnson is a licensed clinical psychologist specializing in anxiety and depression.',
  true
);




