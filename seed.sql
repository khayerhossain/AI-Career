-- Seed data for testing
-- Password for demo user is: demo123 (hashed with bcrypt)

INSERT OR IGNORE INTO users (id, email, password, name) VALUES 
  (1, 'demo@example.com', '$2a$10$Xu0Xu2CrX0XrCaXqOLHvI.N0nF9r0mJ1Fq9mA3lRn.CkYP/xF6ZHm', 'Demo User');

INSERT OR IGNORE INTO user_settings (user_id, ai_style, notifications_enabled, theme) VALUES 
  (1, 'professional', 1, 'light');

INSERT OR IGNORE INTO resumes (user_id, title, personal_info, education, experience, skills, ai_generated_content) VALUES 
  (1, 'Software Engineer Resume', 
   '{"name":"Demo User","email":"demo@example.com","phone":"123-456-7890","location":"New York, NY"}',
   '[{"degree":"BS Computer Science","school":"Tech University","year":"2020"}]',
   '[{"title":"Software Developer","company":"Tech Corp","duration":"2020-2023","description":"Built web applications"}]',
   '["JavaScript","Python","React","Node.js"]',
   'Professional software engineer with 3 years of experience...');

INSERT OR IGNORE INTO study_plans (user_id, title, subjects, goals, schedule, tasks, progress) VALUES 
  (1, 'Web Development Bootcamp',
   '["HTML/CSS","JavaScript","React","Node.js"]',
   'Become a full-stack web developer',
   '{"Monday":["HTML basics","CSS styling"],"Tuesday":["JavaScript fundamentals"],"Wednesday":["React components"],"Thursday":["Node.js basics"],"Friday":["Project work"]}',
   '[{"task":"Complete HTML course","completed":true},{"task":"Build portfolio site","completed":false}]',
   40);

INSERT OR IGNORE INTO chat_history (user_id, message, response, category) VALUES 
  (1, 'How can I improve my resume?', 'Here are some tips to improve your resume: 1. Use action verbs, 2. Quantify achievements, 3. Tailor to job description...', 'career'),
  (1, 'What should I study first?', 'Start with HTML/CSS fundamentals, then move to JavaScript. Build small projects to practice...', 'study');
