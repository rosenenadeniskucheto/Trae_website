-- SQL за управление на поръчки
USE organic_pallets;

-- Таблицата за потребители (вече съществува, но за пълнота)
-- CREATE TABLE IF NOT EXISTS users (...);

-- Създаване на таблица за поръчки
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,              -- Връзка към потребителя (customer)
    pallet_type VARCHAR(50) NOT NULL,   -- Тип палет (standard, euro, custom)
    quantity INT NOT NULL DEFAULT 1,    -- Количество
    delivery_date DATE NOT NULL,        -- Дата на доставка
    notes TEXT,                         -- Допълнителни бележки
    status ENUM('pending', 'processing', 'completed', 'cancelled') DEFAULT 'pending', -- Статус на поръчката
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
