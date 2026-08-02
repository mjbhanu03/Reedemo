-- SQL schema for user, meals, ordering, support, and CMS
-- MySQL 8+

SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';
START TRANSACTION;
SET time_zone = '+00:00';

DROP TABLE IF EXISTS `tbl_order_items`;
DROP TABLE IF EXISTS `tbl_order`;
DROP TABLE IF EXISTS `tbl_schedule`;
DROP TABLE IF EXISTS `tbl_meal_ingredients`;
DROP TABLE IF EXISTS `tbl_meal_data`;
DROP TABLE IF EXISTS `tbl_help_support`;
DROP TABLE IF EXISTS `tbl_contact_us`;
DROP TABLE IF EXISTS `tbl_report`;
DROP TABLE IF EXISTS `tbl_notification`;
DROP TABLE IF EXISTS `tbl_cms`;
DROP TABLE IF EXISTS `tbl_goal`;
DROP TABLE IF EXISTS `tbl_otp`;
DROP TABLE IF EXISTS `tbl_address`;
DROP TABLE IF EXISTS `tbl_timings`;
DROP TABLE IF EXISTS `tbl_ingredients`;
DROP TABLE IF EXISTS `tbl_meal`;
DROP TABLE IF EXISTS `tbl_user`;

CREATE TABLE IF NOT EXISTS `tbl_user` (
  `user_id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `gender` enum('Male','Female') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `dob` date NOT NULL,
  `country_code` varchar(4) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `phone` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `password` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `login_type` enum('G','S') DEFAULT NULL,
  `social_id` varchar(255) DEFAULT NULL,
  `activity` enum('Rookie','Beginner','Intermediate','Advance','True Beast') DEFAULT NULL,
  `latitude` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `longitude` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `weight` decimal(6,4) DEFAULT NULL,
  `target_weight` decimal(6,4) DEFAULT NULL,
  `height` decimal(6,4) DEFAULT NULL,
  `steps` tinyint NOT NULL DEFAULT '1',
  `is_verified` tinyint(1) NOT NULL DEFAULT '0',
  `is_subscribed` tinyint(1) NOT NULL DEFAULT '0',
  `is_lock` tinyint(1) NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uk_tbl_user_email` (`email`),
  UNIQUE KEY `uk_tbl_user_phone` (`country_code`, `phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_goal` (
  `goal_id` bigint NOT NULL AUTO_INCREMENT,
  `title` varchar(100) NOT NULL,
  `description` text,
  `icon_url` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`goal_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_otp` (
  `otp_id` bigint NOT NULL AUTO_INCREMENT,
  `otp` varchar(10) NOT NULL,
  `purpose` enum('s','f') NOT NULL COMMENT 's=signup, f=forgot password',
  `email` varchar(128) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`otp_id`),
  KEY `idx_tbl_otp_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_meal` (
  `meal_id` bigint NOT NULL AUTO_INCREMENT,
  `title` varchar(120) NOT NULL,
  `description` text,
  `calories` decimal(8,2) DEFAULT NULL,
  `carbs` decimal(8,2) DEFAULT NULL,
  `protein` decimal(8,2) DEFAULT NULL,
  `fat` decimal(8,2) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`meal_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_meal_data` (
  `data_id` bigint NOT NULL AUTO_INCREMENT,
  `meal_id` bigint NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`data_id`),
  KEY `idx_tbl_meal_data_meal_id` (`meal_id`),
  CONSTRAINT `fk_tbl_meal_data_meal_id` FOREIGN KEY (`meal_id`) REFERENCES `tbl_meal` (`meal_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_timings` (
  `timing_id` bigint NOT NULL AUTO_INCREMENT,
  `day_type` enum('Morning','Noon','Evening','Night') NOT NULL,
  `start_time` time NOT NULL,
  `end_time` time NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`timing_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_schedule` (
  `schedule_id` bigint NOT NULL AUTO_INCREMENT,
  `meal_id` bigint NOT NULL,
  `date` date NOT NULL,
  `meal_type` enum('breakfast','lunch','dinner') NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`schedule_id`),
  KEY `idx_tbl_schedule_meal_id` (`meal_id`),
  CONSTRAINT `fk_tbl_schedule_meal_id` FOREIGN KEY (`meal_id`) REFERENCES `tbl_meal` (`meal_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_ingredients` (
  `ingredients_id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(120) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`ingredients_id`),
  UNIQUE KEY `uk_tbl_ingredients_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_meal_ingredients` (
  `meal_ingredients_id` bigint NOT NULL AUTO_INCREMENT,
  `meal_id` bigint NOT NULL,
  `ingredients_id` bigint NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`meal_ingredients_id`),
  UNIQUE KEY `uk_tbl_meal_ingredients` (`meal_id`, `ingredients_id`),
  KEY `idx_tbl_meal_ingredients_ingredients_id` (`ingredients_id`),
  CONSTRAINT `fk_tbl_meal_ingredients_meal_id` FOREIGN KEY (`meal_id`) REFERENCES `tbl_meal` (`meal_id`),
  CONSTRAINT `fk_tbl_meal_ingredients_ingredients_id` FOREIGN KEY (`ingredients_id`) REFERENCES `tbl_ingredients` (`ingredients_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_address` (
  `address_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `address_type` enum('office','home') NOT NULL,
  `latitude` varchar(128) DEFAULT NULL,
  `longitude` varchar(128) DEFAULT NULL,
  `place_name` varchar(255) DEFAULT NULL,
  `house_number` varchar(64) DEFAULT NULL,
  `block` varchar(64) DEFAULT NULL,
  `road` varchar(128) DEFAULT NULL,
  `address_information` text,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`address_id`),
  KEY `idx_tbl_address_user_id` (`user_id`),
  CONSTRAINT `fk_tbl_address_user_id` FOREIGN KEY (`user_id`) REFERENCES `tbl_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_order` (
  `order_id` bigint NOT NULL AUTO_INCREMENT,
  `address_id` bigint NOT NULL,
  `timings_id` bigint NOT NULL,
  `note` text,
  `status` enum('placed','confirmed','in preparation','out for delivery','completed') NOT NULL DEFAULT 'placed',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`order_id`),
  KEY `idx_tbl_order_address_id` (`address_id`),
  KEY `idx_tbl_order_timings_id` (`timings_id`),
  CONSTRAINT `fk_tbl_order_address_id` FOREIGN KEY (`address_id`) REFERENCES `tbl_address` (`address_id`),
  CONSTRAINT `fk_tbl_order_timings_id` FOREIGN KEY (`timings_id`) REFERENCES `tbl_timings` (`timing_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_order_items` (
  `order_items_id` bigint NOT NULL AUTO_INCREMENT,
  `order_id` bigint NOT NULL,
  `item_id` bigint NOT NULL COMMENT 'References meal_id from tbl_meal',
  `qty` int NOT NULL DEFAULT '1',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`order_items_id`),
  KEY `idx_tbl_order_items_order_id` (`order_id`),
  KEY `idx_tbl_order_items_item_id` (`item_id`),
  CONSTRAINT `fk_tbl_order_items_order_id` FOREIGN KEY (`order_id`) REFERENCES `tbl_order` (`order_id`),
  CONSTRAINT `fk_tbl_order_items_item_id` FOREIGN KEY (`item_id`) REFERENCES `tbl_meal` (`meal_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_help_support` (
  `help_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `name` varchar(120) NOT NULL,
  `country_code` varchar(4) DEFAULT NULL,
  `phone` varchar(16) DEFAULT NULL,
  `email` varchar(128) DEFAULT NULL,
  `description` text,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`help_id`),
  KEY `idx_tbl_help_support_user_id` (`user_id`),
  CONSTRAINT `fk_tbl_help_support_user_id` FOREIGN KEY (`user_id`) REFERENCES `tbl_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_contact_us` (
  `contact_id` bigint NOT NULL AUTO_INCREMENT,
  `first_name` varchar(64) NOT NULL,
  `last_name` varchar(64) DEFAULT NULL,
  `email` varchar(128) NOT NULL,
  `subject` varchar(255) DEFAULT NULL,
  `description` text,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`contact_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_report` (
  `report_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `description` text,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`report_id`),
  KEY `idx_tbl_report_user_id` (`user_id`),
  CONSTRAINT `fk_tbl_report_user_id` FOREIGN KEY (`user_id`) REFERENCES `tbl_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_notification` (
  `notification_id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `title` varchar(255) NOT NULL,
  `message` text,
  `is_read` tinyint(1) NOT NULL DEFAULT '0',
  `notification_type` enum('order_status','system') NOT NULL DEFAULT 'system',
  `order_id` bigint DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`notification_id`),
  KEY `idx_tbl_notification_user_id` (`user_id`),
  KEY `idx_tbl_notification_order_id` (`order_id`),
  CONSTRAINT `fk_tbl_notification_user_id` FOREIGN KEY (`user_id`) REFERENCES `tbl_user` (`user_id`),
  CONSTRAINT `fk_tbl_notification_order_id` FOREIGN KEY (`order_id`) REFERENCES `tbl_order` (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tbl_cms` (
  `cms_id` bigint NOT NULL AUTO_INCREMENT,
  `tag_name` varchar(64) NOT NULL,
  `description` text,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_delete` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`cms_id`),
  UNIQUE KEY `uk_tbl_cms_tag_name` (`tag_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Static timing data
INSERT INTO `tbl_timings` (`day_type`, `start_time`, `end_time`) VALUES
('Morning', '07:00:00', '11:00:00'),
('Noon', '11:00:00', '15:00:00'),
('Evening', '15:00:00', '19:00:00'),
('Night', '19:00:00', '23:00:00');

-- Static ingredients data
INSERT INTO `tbl_ingredients` (`name`) VALUES
('Chicken Breast'),
('Egg'),
('Brown Rice'),
('Oats'),
('Spinach'),
('Broccoli'),
('Tomato'),
('Onion'),
('Olive Oil'),
('Almonds'),
('Milk'),
('Paneer');

-- Static CMS data (faq, abouts, terms&conditions, privacypolicy)
INSERT INTO `tbl_cms` (`tag_name`, `description`) VALUES
('faq', 'Frequently asked questions content goes here.'),
('abouts', 'About us content goes here.'),
('terms&conditions', 'Terms and conditions content goes here.'),
('privacypolicy', 'Privacy policy content goes here.');

COMMIT;
