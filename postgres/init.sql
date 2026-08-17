CREATE TABLE IF NOT EXISTS orders (
    order_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    product VARCHAR(100) NOT NULL,
    amount NUMERIC(10, 2) NOT NULL,
    order_date DATE NOT NULL DEFAULT CURRENT_DATE
);

-- Тестовые данные, имитируем "старую" систему заказов
INSERT INTO orders (user_id, product, amount, order_date) VALUES
(101, 'laptop', 899.99, '2026-08-10'),
(102, 'phone', 599.50, '2026-08-11'),
(103, 'headphones', 129.00, '2026-08-12'),
(104, 'monitor', 349.99, '2026-08-13'),
(105, 'keyboard', 79.99, '2026-08-14'),
(106, 'mouse', 39.99, '2026-08-15'),
(107, 'laptop', 1099.00, '2026-08-16'),
(108, 'phone', 799.00, '2026-08-17');