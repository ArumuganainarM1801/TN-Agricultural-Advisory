CREATE DATABASE IF NOT EXISTS agricultural_advisory;

USE agricultural_advisory;

CREATE TABLE IF NOT EXISTS search_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    district VARCHAR(100) NOT NULL,
    temperature DECIMAL(5,2),
    humidity INT,
    weather_condition VARCHAR(50),
    language VARCHAR(10) DEFAULT 'en',
    user_agent TEXT,
    search_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_district (district),
    INDEX idx_search_time (search_time)
);