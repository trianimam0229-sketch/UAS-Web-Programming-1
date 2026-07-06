CREATE DATABASE IF NOT EXISTS db_trian_cms;
USE db_trian_cms;

CREATE TABLE IF NOT EXISTS articles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    content TEXT NOT NULL,
    date VARCHAR(50) NOT NULL,
    image VARCHAR(255) DEFAULT NULL
);