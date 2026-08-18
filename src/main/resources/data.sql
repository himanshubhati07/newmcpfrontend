INSERT INTO exercises (name, instructions, image_url) VALUES
('Push-up', 'Keep the body straight, lower the chest, then push back up.', 'https://images.example.com/push-up.jpg'),
('Squat', 'Stand with feet shoulder-width apart, lower the hips, then stand.', 'https://images.example.com/squat.jpg'),
('Plank', 'Hold a straight body position supported by forearms and toes.', 'https://images.example.com/plank.jpg')
ON CONFLICT (name) DO NOTHING;

INSERT INTO members (name, email) VALUES
('Aarav Sharma', 'aarav@example.com'),
('Maya Patel', 'maya@example.com'),
('Noah Singh', 'noah@example.com')
ON CONFLICT (email) DO NOTHING;

INSERT INTO user_accounts (username, password) VALUES
('admin', '$2b$12$6EyIhhxP/rjO9lF00uattue0mzaNr7Bf.8utvzP6rRBmHdn2CXvuG'),
('manager', '$2b$12$6EyIhhxP/rjO9lF00uattue0mzaNr7Bf.8utvzP6rRBmHdn2CXvuG'),
('staff', '$2b$12$6EyIhhxP/rjO9lF00uattue0mzaNr7Bf.8utvzP6rRBmHdn2CXvuG')
ON CONFLICT (username) DO NOTHING;

INSERT INTO check_in_records (member_id, check_in_time, check_out_time)
SELECT m.id, CURRENT_TIMESTAMP - INTERVAL '2 days', CURRENT_TIMESTAMP - INTERVAL '2 days' + INTERVAL '1 hour' FROM members m WHERE m.email='aarav@example.com'
AND NOT EXISTS (SELECT 1 FROM check_in_records r WHERE r.member_id=m.id AND r.check_in_time::date=(CURRENT_TIMESTAMP - INTERVAL '2 days')::date);
INSERT INTO check_in_records (member_id, check_in_time, check_out_time)
SELECT m.id, CURRENT_TIMESTAMP - INTERVAL '1 day', CURRENT_TIMESTAMP - INTERVAL '1 day' + INTERVAL '45 minutes' FROM members m WHERE m.email='maya@example.com'
AND NOT EXISTS (SELECT 1 FROM check_in_records r WHERE r.member_id=m.id AND r.check_in_time::date=(CURRENT_TIMESTAMP - INTERVAL '1 day')::date);
INSERT INTO check_in_records (member_id, check_in_time, check_out_time)
SELECT m.id, CURRENT_TIMESTAMP - INTERVAL '3 hours', CURRENT_TIMESTAMP - INTERVAL '2 hours' FROM members m WHERE m.email='noah@example.com'
AND NOT EXISTS (SELECT 1 FROM check_in_records r WHERE r.member_id=m.id AND r.check_in_time::date=CURRENT_TIMESTAMP::date);
