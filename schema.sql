-- SQL за управление на клиенти и поръчки

USE organic_pallets;

-- 4. Таблица за съобщения от контактната форма
CREATE TABLE IF NOT EXISTS contact_submissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(191) NOT NULL,
    message TEXT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Права за достъп (по желание)
-- CREATE USER IF NOT EXISTS 'User'@'localhost' IDENTIFIED BY 'UserPassword';
-- GRANT ALL PRIVILEGES ON organic_pallets.* TO 'User'@'localhost';
-- FLUSH PRIVILEGES;
