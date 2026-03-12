-- Създаване на базата данни
CREATE DATABASE IF NOT EXISTS organic_pallets;
USE organic_pallets;

-- Създаване на таблицата за потребители
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(191) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL, -- Тук ще се пазят криптираните с bcrypt пароли
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Добавяне на потребител User и даване на права за organic_pallets
-- Променете 'UserPassword' с реална парола
CREATE USER IF NOT EXISTS 'User'@'localhost' IDENTIFIED BY 'UserPassword';
GRANT ALL PRIVILEGES ON organic_pallets.* TO 'User'@'localhost';
FLUSH PRIVILEGES;
