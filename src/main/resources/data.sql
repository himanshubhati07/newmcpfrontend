INSERT INTO exercises (id,name,instructions,image_url) VALUES
(1,'Squat','Stand with feet shoulder-width apart, lower the hips, then return to standing.','https://example.com/images/squat.jpg'),
(2,'Push-up','Keep the body straight, lower the chest, then push back up.','https://example.com/images/push-up.jpg'),
(3,'Plank','Hold a straight-body position supported by forearms and toes.','https://example.com/images/plank.jpg') ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('exercises','id'), COALESCE((SELECT MAX(id) FROM exercises),1));
INSERT INTO members (id,name) VALUES (1,'Alex Morgan'),(2,'Jordan Lee'),(3,'Taylor Singh') ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('members','id'), COALESCE((SELECT MAX(id) FROM members),1));
INSERT INTO check_in_records (id,member_id,checked_in_at,checked_out_at) VALUES
(1,1,NOW()-INTERVAL '2 days',NOW()-INTERVAL '2 days'+INTERVAL '1 hour'),
(2,2,NOW()-INTERVAL '1 day',NOW()-INTERVAL '1 day'+INTERVAL '90 minutes'),
(3,3,NOW()-INTERVAL '30 minutes',NULL) ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('check_in_records','id'), COALESCE((SELECT MAX(id) FROM check_in_records),1));
INSERT INTO user_accounts (id,username,password) VALUES (1,'admin','$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'),(2,'staff','$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'),(3,'trainer','$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy') ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('user_accounts','id'), COALESCE((SELECT MAX(id) FROM user_accounts),1));
