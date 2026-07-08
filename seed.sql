-- ============================================================
-- SomBlood bootstrap seed script
-- Run this ONCE against your PostgreSQL database (somblood_db)
-- AFTER the app has started at least once (so Hibernate creates the tables).
-- ============================================================

-- 1) First ADMIN account
-- Email:    admin@somblood.so
-- Password: Admin@123   (change this after first login)
-- The hash below is a real BCrypt hash of "Admin@123" generated with 10 rounds.
INSERT INTO users (full_name, email, password, role, enabled, created_at)
VALUES (
    'System Admin',
    'admin@somblood.so',
    '$2b$10$J34/D2Sfxzm5TaCbGAhEhuqA28i6s4UCol9A4MC03CkB1jf5Ymlju',
    'ROLE_ADMIN',
    true,
    NOW()
)
ON CONFLICT (email) DO NOTHING;

-- 2) Reference data: Cities
INSERT INTO cities (name) VALUES
    ('Mogadishu'),
    ('Hargeisa'),
    ('Garowe'),
    ('Bosaso'),
    ('Baidoa'),
    ('Kismayo'),
    ('Beledweyne')
ON CONFLICT (name) DO NOTHING;

-- 3) Reference data: Blood types
INSERT INTO blood_types (type) VALUES
    ('A+'), ('A-'),
    ('B+'), ('B-'),
    ('AB+'), ('AB-'),
    ('O+'), ('O-')
ON CONFLICT (type) DO NOTHING;
