-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Apr 01, 2026 at 06:28 AM
-- Server version: 8.4.7
-- PHP Version: 8.3.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `reedemo`
--

-- --------------------------------------------------------

--
-- Table structure for table `tbl_admin`
--

DROP TABLE IF EXISTS `tbl_admin`;
CREATE TABLE IF NOT EXISTS `tbl_admin` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `username` varchar(150) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` enum('admin','superadmin') DEFAULT NULL,
  `is_lock` tinyint(1) DEFAULT '0',
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_admin`
--

INSERT INTO `tbl_admin` (`id`, `username`, `email`, `password`, `role`, `is_lock`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 'jay', 'jay123@gmail.com', 'aa718893bfe3e587047c81af40269d14', 'superadmin', 0, 1, 0, '2026-03-26 12:12:59', '2026-03-30 05:19:52'),
(3, 'darsh', 'darsh@gmail.com', '36af72130645c7fe73f5843539931c4b', 'admin', 0, 1, 1, '2026-03-27 05:12:47', '2026-03-30 05:24:48'),
(4, 'hansa', 'hansa@gmail.com', 'a44f247d49f37e6180260d863c33a41f', 'admin', 0, 1, 0, '2026-03-30 09:13:08', '2026-03-30 09:13:08');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_admin_device`
--

DROP TABLE IF EXISTS `tbl_admin_device`;
CREATE TABLE IF NOT EXISTS `tbl_admin_device` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `admin_id` bigint DEFAULT NULL,
  `token` text,
  `device_token` text,
  `device_type` varchar(50) DEFAULT NULL,
  `device_name` varchar(100) DEFAULT NULL,
  `device_model` varchar(100) DEFAULT NULL,
  `os_version` varchar(50) DEFAULT NULL,
  `uuid` varchar(255) DEFAULT NULL,
  `ip` varchar(50) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `admin_id` (`admin_id`)
) ENGINE=MyISAM AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_admin_device`
--

INSERT INTO `tbl_admin_device` (`id`, `admin_id`, `token`, `device_token`, `device_type`, `device_name`, `device_model`, `os_version`, `uuid`, `ip`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(7, 4, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZG1pbl9pZCI6NCwicm9sZSI6ImFkbWluIiwidXNlcm5hbWUiOiJoYW5zYSIsImVtYWlsIjoiaGFuc2FAZ21haWwuY29tIiwiaWF0IjoxNzc0ODYyMTg1LCJleHAiOjE4MDYzOTgxODV9.x7QLT2_x3rEXBV9Qule7uVIt-GtnCK-4uk8DfPYZhl4', 'jayhlis', 'Tablet', 'Apple X', 'SM-MM-1123', '5.2', 'JAYUUID', '192.30.2.2', 1, 0, '2026-03-30 09:16:25', '2026-03-30 09:16:25'),
(5, 1, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZG1pbl9pZCI6MSwicm9sZSI6InN1cGVyYWRtaW4iLCJ1c2VybmFtZSI6ImpheW1hbmdlIiwiZW1haWwiOiJqYXlAZ21haWwuY29tIiwiaWF0IjoxNzc0NTM1MTkxLCJleHAiOjE4MDYwNzExOTF9.pVC7qmgs10LckdMcO8azcxzmvrvpm-zC26dnfFZvF6g', 'AmdahdfANda1275', 'phone', 'iPhone 12', 'iP-12', '10.2', 'ADawwndajnd3', ' 192.168.45.2', 1, 0, '2026-03-26 14:26:31', '2026-03-26 14:26:31'),
(6, 3, NULL, 'jayhlis', 'Tablet', 'Apple X', 'SM-MM-1123', '5.2', 'JAYUUID', '192.30.2.2', 0, 0, '2026-03-27 05:14:27', '2026-03-27 05:17:14');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_amenities`
--

DROP TABLE IF EXISTS `tbl_amenities`;
CREATE TABLE IF NOT EXISTS `tbl_amenities` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(150) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_amenities`
--

INSERT INTO `tbl_amenities` (`id`, `name`, `image`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 'Parking Facility', 'http.com', 0, 1, '2026-03-30 06:07:46', '2026-03-30 06:13:29'),
(2, 'AC', 'ac.jpg', 1, 0, '2026-03-30 09:46:34', '2026-03-30 09:46:34'),
(3, 'Swimming Pool', 'swimmingpool.jpeg', 1, 0, '2026-03-30 09:46:34', '2026-03-30 09:46:34');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_categories`
--

DROP TABLE IF EXISTS `tbl_categories`;
CREATE TABLE IF NOT EXISTS `tbl_categories` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(150) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_categories`
--

INSERT INTO `tbl_categories` (`id`, `name`, `image`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 'Gym Mechanics', 'http:localhost:3307/image.com', 0, 1, '2026-03-30 05:37:49', '2026-03-30 05:55:57'),
(2, 'Fast Food', 'http:localhost:3307/image.com', 1, 0, '2026-03-30 05:42:57', '2026-03-30 05:42:57');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_contact_us`
--

DROP TABLE IF EXISTS `tbl_contact_us`;
CREATE TABLE IF NOT EXISTS `tbl_contact_us` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `subject` varchar(255) DEFAULT NULL,
  `message` text,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_interest`
--

DROP TABLE IF EXISTS `tbl_interest`;
CREATE TABLE IF NOT EXISTS `tbl_interest` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `name` varchar(150) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_interest`
--

INSERT INTO `tbl_interest` (`id`, `name`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 'Archery chilling', 0, 1, '2026-03-27 09:55:49', '2026-03-30 06:22:34'),
(2, 'Theatre', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(3, 'Traveling', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(4, 'Video Games', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(5, 'Sports', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(6, 'Reading', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(7, 'Photography', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(8, 'Painting', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(9, 'Events', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(10, 'Dancing', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(11, 'Camping', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(12, 'Technology', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(13, 'Art', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(14, 'Fitness Clubs', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(15, 'Restaurants', 1, 0, '2026-03-27 09:55:49', '2026-03-27 09:55:49'),
(16, 'Chilling', 1, 0, '2026-03-30 06:17:56', '2026-03-30 06:17:56');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_merchants`
--

DROP TABLE IF EXISTS `tbl_merchants`;
CREATE TABLE IF NOT EXISTS `tbl_merchants` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `admin_id` bigint DEFAULT NULL,
  `merchant_name` varchar(255) DEFAULT NULL,
  `logo_image` varchar(255) DEFAULT NULL,
  `cover_image` varchar(255) DEFAULT NULL,
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  `address` text,
  `email` varchar(255) DEFAULT NULL,
  `country_code` varchar(10) DEFAULT NULL,
  `mobile_number` varchar(20) DEFAULT NULL,
  `about_description` text,
  `category_id` bigint DEFAULT NULL,
  `is_opened` tinyint(1) DEFAULT '0',
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `admin_id` (`admin_id`),
  KEY `category_id` (`category_id`)
) ENGINE=MyISAM AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_merchants`
--

INSERT INTO `tbl_merchants` (`id`, `admin_id`, `merchant_name`, `logo_image`, `cover_image`, `latitude`, `longitude`, `address`, `email`, `country_code`, `mobile_number`, `about_description`, `category_id`, `is_opened`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(10, 4, 'club gym', 'https://example.com/logo.png', 'https://example.com/cover.png', 23.02250000, 72.57290000, 'Ahmedabad, Gujarat', 'clubgym@gmail.com', '+91', '9876543252', 'Best gym in ahmedabad', 2, 0, 0, 1, '2026-03-30 09:55:00', '2026-03-30 10:39:37'),
(11, 4, 'Club Gymnastics', 'clubgym_logo.jpg', 'clubgym_cover.jpg', 23.02250000, 72.57290000, 'Ahmedabad, Gujarat', 'clgym@gmail.com', '+91', '8956237410', 'Loverly', NULL, 0, 1, 0, '2026-03-30 10:15:44', '2026-03-30 12:42:36');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_merchant_amenities`
--

DROP TABLE IF EXISTS `tbl_merchant_amenities`;
CREATE TABLE IF NOT EXISTS `tbl_merchant_amenities` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `merchant_id` bigint DEFAULT NULL,
  `amenity_id` bigint DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `merchant_id` (`merchant_id`),
  KEY `amenity_id` (`amenity_id`)
) ENGINE=MyISAM AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_merchant_amenities`
--

INSERT INTO `tbl_merchant_amenities` (`id`, `merchant_id`, `amenity_id`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 1, 2, 1, 0, '2026-03-30 09:18:36', '2026-03-30 09:18:36'),
(2, 1, 3, 1, 0, '2026-03-30 09:18:36', '2026-03-30 09:18:36'),
(3, 2, 2, 1, 0, '2026-03-30 09:20:03', '2026-03-30 09:20:03'),
(4, 2, 3, 1, 0, '2026-03-30 09:20:03', '2026-03-30 09:20:03'),
(5, 3, 2, 1, 0, '2026-03-30 09:20:43', '2026-03-30 09:20:43'),
(6, 3, 3, 1, 0, '2026-03-30 09:20:43', '2026-03-30 09:20:43'),
(7, 4, 2, 1, 0, '2026-03-30 09:23:20', '2026-03-30 09:23:20'),
(8, 4, 3, 1, 0, '2026-03-30 09:23:20', '2026-03-30 09:23:20'),
(27, 5, 2, 1, 0, '2026-03-30 12:47:52', '2026-03-30 12:47:52'),
(26, 5, 1, 1, 0, '2026-03-30 12:47:52', '2026-03-30 12:47:52'),
(11, 6, 2, 1, 0, '2026-03-30 09:39:29', '2026-03-30 09:39:29'),
(12, 6, 3, 1, 0, '2026-03-30 09:39:29', '2026-03-30 09:39:29'),
(13, 7, 2, 1, 0, '2026-03-30 09:49:34', '2026-03-30 09:49:34'),
(14, 7, 3, 1, 0, '2026-03-30 09:49:34', '2026-03-30 09:49:34'),
(15, 8, 2, 1, 0, '2026-03-30 09:52:08', '2026-03-30 09:52:08'),
(16, 8, 3, 1, 0, '2026-03-30 09:52:08', '2026-03-30 09:52:08'),
(17, 9, 2, 1, 0, '2026-03-30 09:54:13', '2026-03-30 09:54:13'),
(18, 9, 3, 1, 0, '2026-03-30 09:54:13', '2026-03-30 09:54:13'),
(19, 10, 2, 1, 0, '2026-03-30 09:55:00', '2026-03-30 09:55:00'),
(20, 10, 3, 1, 0, '2026-03-30 09:55:00', '2026-03-30 09:55:00'),
(29, 11, 2, 1, 0, '2026-03-30 12:48:47', '2026-03-30 12:48:47'),
(28, 11, 1, 1, 0, '2026-03-30 12:48:47', '2026-03-30 12:48:47');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_merchant_favourite`
--

DROP TABLE IF EXISTS `tbl_merchant_favourite`;
CREATE TABLE IF NOT EXISTS `tbl_merchant_favourite` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `merchant_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `merchant_id` (`merchant_id`),
  KEY `user_id` (`user_id`)
) ENGINE=MyISAM AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb3;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_merchant_media`
--

DROP TABLE IF EXISTS `tbl_merchant_media`;
CREATE TABLE IF NOT EXISTS `tbl_merchant_media` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `merchant_id` bigint DEFAULT NULL,
  `media_url` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `merchant_id` (`merchant_id`)
) ENGINE=MyISAM AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_merchant_media`
--

INSERT INTO `tbl_merchant_media` (`id`, `merchant_id`, `media_url`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(2, 2, 'https://example.com/img2.png', 1, 0, '2026-03-30 09:20:03', '2026-03-30 09:20:03'),
(3, 3, 'https://example.com/img1.png', 1, 0, '2026-03-30 09:20:43', '2026-03-30 09:20:43'),
(4, 3, 'https://example.com/img2.png', 1, 0, '2026-03-30 09:20:43', '2026-03-30 09:20:43'),
(5, 4, 'https://example.com/img1.png', 1, 0, '2026-03-30 09:23:20', '2026-03-30 09:23:20'),
(6, 4, 'https://example.com/img2.png', 1, 0, '2026-03-30 09:23:20', '2026-03-30 09:23:20'),
(7, 5, 'https://example.com/img1.png', 1, 0, '2026-03-30 09:36:11', '2026-03-30 09:36:11'),
(8, 5, 'https://example.com/img2.png', 1, 0, '2026-03-30 09:36:11', '2026-03-30 09:36:11'),
(9, 6, 'https://example.com/img1.png', 1, 0, '2026-03-30 09:39:29', '2026-03-30 09:39:29'),
(10, 6, 'https://example.com/img2.png', 1, 0, '2026-03-30 09:39:29', '2026-03-30 09:39:29'),
(11, 7, 'https://example.com/img1.png', 1, 0, '2026-03-30 09:49:34', '2026-03-30 09:49:34'),
(12, 7, 'https://example.com/img2.png', 1, 0, '2026-03-30 09:49:34', '2026-03-30 09:49:34'),
(13, 8, 'https://example.com/img1.png', 1, 0, '2026-03-30 09:52:08', '2026-03-30 09:52:08'),
(14, 8, 'https://example.com/img2.png', 1, 0, '2026-03-30 09:52:08', '2026-03-30 09:52:08'),
(15, 9, 'https://example.com/img1.png', 1, 0, '2026-03-30 09:54:13', '2026-03-30 09:54:13'),
(16, 9, 'https://example.com/img2.png', 1, 0, '2026-03-30 09:54:13', '2026-03-30 09:54:13'),
(17, 10, 'https://example.com/img1.png', 1, 0, '2026-03-30 09:55:00', '2026-03-30 09:55:00'),
(18, 10, 'https://example.com/img2.png', 1, 0, '2026-03-30 09:55:00', '2026-03-30 09:55:00'),
(19, 11, 'https://example.com/powerfit/gym-floor.png', 1, 0, '2026-03-30 10:15:44', '2026-03-30 10:15:44'),
(20, 11, 'https://example.com/powerfit/cardio-section.png', 1, 0, '2026-03-30 10:15:44', '2026-03-30 10:15:44'),
(21, 11, 'https://example.com/powerfit/weight-area.png', 1, 0, '2026-03-30 10:15:44', '2026-03-30 10:15:44'),
(22, 11, 'https://example.com/powerfit/locker-room.png', 1, 0, '2026-03-30 10:15:44', '2026-03-30 10:15:44'),
(23, 11, 'jjjj.com', 1, 0, '2026-03-30 12:44:26', '2026-03-30 12:44:26');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_merchant_rating`
--

DROP TABLE IF EXISTS `tbl_merchant_rating`;
CREATE TABLE IF NOT EXISTS `tbl_merchant_rating` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `merchant_id` bigint DEFAULT NULL,
  `rating` int DEFAULT NULL,
  `comment` text,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `merchant_id` (`merchant_id`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_merchant_rating`
--

INSERT INTO `tbl_merchant_rating` (`id`, `user_id`, `merchant_id`, `rating`, `comment`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 13, 11, 4, 'This is very cute', 1, 0, '2026-03-30 18:31:40', '2026-03-31 12:39:12');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_merchant_timing`
--

DROP TABLE IF EXISTS `tbl_merchant_timing`;
CREATE TABLE IF NOT EXISTS `tbl_merchant_timing` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `merchant_id` bigint DEFAULT NULL,
  `start_time` time DEFAULT NULL,
  `end_time` time DEFAULT NULL,
  `day` enum('mon','tue','wed','thu','fri','sat','sun') DEFAULT NULL,
  `is_opened` tinyint(1) DEFAULT '1',
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `merchant_id` (`merchant_id`)
) ENGINE=MyISAM AUTO_INCREMENT=71 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_merchant_timing`
--

INSERT INTO `tbl_merchant_timing` (`id`, `merchant_id`, `start_time`, `end_time`, `day`, `is_opened`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 3, '09:00:00', '10:00:00', 'mon', 1, 1, 0, '2026-03-30 09:20:43', '2026-03-30 09:20:43'),
(2, 3, '09:00:00', '10:00:00', 'tue', 1, 1, 0, '2026-03-30 09:20:43', '2026-03-30 09:20:43'),
(3, 3, '09:00:00', '10:00:00', 'wed', 1, 1, 0, '2026-03-30 09:20:43', '2026-03-30 09:20:43'),
(4, 3, '09:00:00', '10:00:00', 'thu', 1, 1, 0, '2026-03-30 09:20:43', '2026-03-30 09:20:43'),
(5, 3, '09:00:00', '10:00:00', 'fri', 1, 1, 0, '2026-03-30 09:20:43', '2026-03-30 09:20:43'),
(6, 3, '10:00:00', '10:30:00', 'sat', 1, 1, 0, '2026-03-30 09:20:43', '2026-03-30 09:20:43'),
(7, 3, '00:00:00', '00:00:00', 'sun', 0, 1, 0, '2026-03-30 09:20:43', '2026-03-30 09:20:43'),
(8, 4, '09:00:00', '10:00:00', 'mon', 1, 1, 0, '2026-03-30 09:23:20', '2026-03-30 09:23:20'),
(9, 4, '09:00:00', '10:00:00', 'tue', 1, 1, 0, '2026-03-30 09:23:20', '2026-03-30 09:23:20'),
(10, 4, '09:00:00', '10:00:00', 'wed', 1, 1, 0, '2026-03-30 09:23:20', '2026-03-30 09:23:20'),
(11, 4, '09:00:00', '10:00:00', 'thu', 1, 1, 0, '2026-03-30 09:23:20', '2026-03-30 09:23:20'),
(12, 4, '09:00:00', '10:00:00', 'fri', 1, 1, 0, '2026-03-30 09:23:20', '2026-03-30 09:23:20'),
(13, 4, '10:00:00', '10:30:00', 'sat', 1, 1, 0, '2026-03-30 09:23:20', '2026-03-30 09:23:20'),
(14, 4, '00:00:00', '00:00:00', 'sun', 0, 1, 0, '2026-03-30 09:23:20', '2026-03-30 09:23:20'),
(70, 5, '00:00:00', '00:00:00', 'sun', 0, 1, 0, '2026-03-30 12:51:07', '2026-03-30 12:51:07'),
(69, 5, '10:00:00', '10:30:00', 'sat', 1, 1, 0, '2026-03-30 12:51:07', '2026-03-30 12:51:07'),
(68, 5, '09:00:00', '10:00:00', 'fri', 1, 1, 0, '2026-03-30 12:51:07', '2026-03-30 12:51:07'),
(67, 5, '09:00:00', '10:00:00', 'thu', 1, 1, 0, '2026-03-30 12:51:07', '2026-03-30 12:51:07'),
(66, 5, '09:00:00', '10:00:00', 'wed', 1, 1, 0, '2026-03-30 12:51:07', '2026-03-30 12:51:07'),
(65, 5, '09:00:00', '10:00:00', 'tue', 1, 1, 0, '2026-03-30 12:51:07', '2026-03-30 12:51:07'),
(64, 5, '09:00:00', '12:00:00', 'mon', 1, 1, 0, '2026-03-30 12:51:07', '2026-03-30 12:51:07'),
(22, 6, '09:00:00', '10:00:00', 'mon', 1, 1, 0, '2026-03-30 09:39:29', '2026-03-30 09:39:29'),
(23, 6, '09:00:00', '10:00:00', 'tue', 1, 1, 0, '2026-03-30 09:39:29', '2026-03-30 09:39:29'),
(24, 6, '09:00:00', '10:00:00', 'wed', 1, 1, 0, '2026-03-30 09:39:29', '2026-03-30 09:39:29'),
(25, 6, '09:00:00', '10:00:00', 'thu', 1, 1, 0, '2026-03-30 09:39:29', '2026-03-30 09:39:29'),
(26, 6, '09:00:00', '10:00:00', 'fri', 1, 1, 0, '2026-03-30 09:39:29', '2026-03-30 09:39:29'),
(27, 6, '10:00:00', '10:30:00', 'sat', 1, 1, 0, '2026-03-30 09:39:29', '2026-03-30 09:39:29'),
(28, 6, '00:00:00', '00:00:00', 'sun', 0, 1, 0, '2026-03-30 09:39:29', '2026-03-30 09:39:29'),
(29, 7, '09:00:00', '10:00:00', 'mon', 1, 1, 0, '2026-03-30 09:49:34', '2026-03-30 09:49:34'),
(30, 7, '09:00:00', '10:00:00', 'tue', 1, 1, 0, '2026-03-30 09:49:34', '2026-03-30 09:49:34'),
(31, 7, '09:00:00', '10:00:00', 'wed', 1, 1, 0, '2026-03-30 09:49:34', '2026-03-30 09:49:34'),
(32, 7, '09:00:00', '10:00:00', 'thu', 1, 1, 0, '2026-03-30 09:49:34', '2026-03-30 09:49:34'),
(33, 7, '09:00:00', '10:00:00', 'fri', 1, 1, 0, '2026-03-30 09:49:34', '2026-03-30 09:49:34'),
(34, 7, '10:00:00', '10:30:00', 'sat', 1, 1, 0, '2026-03-30 09:49:34', '2026-03-30 09:49:34'),
(35, 7, '00:00:00', '00:00:00', 'sun', 0, 1, 0, '2026-03-30 09:49:34', '2026-03-30 09:49:34'),
(36, 8, '09:00:00', '10:00:00', 'mon', 1, 1, 0, '2026-03-30 09:52:08', '2026-03-30 09:52:08'),
(37, 8, '09:00:00', '10:00:00', 'tue', 1, 1, 0, '2026-03-30 09:52:08', '2026-03-30 09:52:08'),
(38, 8, '09:00:00', '10:00:00', 'wed', 1, 1, 0, '2026-03-30 09:52:08', '2026-03-30 09:52:08'),
(39, 8, '09:00:00', '10:00:00', 'thu', 1, 1, 0, '2026-03-30 09:52:08', '2026-03-30 09:52:08'),
(40, 8, '09:00:00', '10:00:00', 'fri', 1, 1, 0, '2026-03-30 09:52:08', '2026-03-30 09:52:08'),
(41, 8, '10:00:00', '10:30:00', 'sat', 1, 1, 0, '2026-03-30 09:52:08', '2026-03-30 09:52:08'),
(42, 8, '00:00:00', '00:00:00', 'sun', 0, 1, 0, '2026-03-30 09:52:08', '2026-03-30 09:52:08'),
(43, 9, '09:00:00', '10:00:00', 'mon', 1, 1, 0, '2026-03-30 09:54:13', '2026-03-30 09:54:13'),
(44, 9, '09:00:00', '10:00:00', 'tue', 1, 1, 0, '2026-03-30 09:54:13', '2026-03-30 09:54:13'),
(45, 9, '09:00:00', '10:00:00', 'wed', 1, 1, 0, '2026-03-30 09:54:13', '2026-03-30 09:54:13'),
(46, 9, '09:00:00', '10:00:00', 'thu', 1, 1, 0, '2026-03-30 09:54:13', '2026-03-30 09:54:13'),
(47, 9, '09:00:00', '10:00:00', 'fri', 1, 1, 0, '2026-03-30 09:54:13', '2026-03-30 09:54:13'),
(48, 9, '10:00:00', '10:30:00', 'sat', 1, 1, 0, '2026-03-30 09:54:13', '2026-03-30 09:54:13'),
(49, 9, '00:00:00', '00:00:00', 'sun', 0, 1, 0, '2026-03-30 09:54:13', '2026-03-30 09:54:13'),
(50, 10, '09:00:00', '10:00:00', 'mon', 1, 1, 0, '2026-03-30 09:55:00', '2026-03-30 09:55:00'),
(51, 10, '09:00:00', '10:00:00', 'tue', 1, 1, 0, '2026-03-30 09:55:00', '2026-03-30 09:55:00'),
(52, 10, '09:00:00', '10:00:00', 'wed', 1, 1, 0, '2026-03-30 09:55:00', '2026-03-30 09:55:00'),
(53, 10, '09:00:00', '10:00:00', 'thu', 1, 1, 0, '2026-03-30 09:55:00', '2026-03-30 09:55:00'),
(54, 10, '09:00:00', '10:00:00', 'fri', 1, 1, 0, '2026-03-30 09:55:00', '2026-03-30 09:55:00'),
(55, 10, '10:00:00', '10:30:00', 'sat', 1, 1, 0, '2026-03-30 09:55:00', '2026-03-30 09:55:00'),
(56, 10, '00:00:00', '00:00:00', 'sun', 0, 1, 0, '2026-03-30 09:55:00', '2026-03-30 09:55:00'),
(57, 11, '05:00:00', '23:00:00', 'mon', 1, 1, 0, '2026-03-30 10:15:44', '2026-03-30 10:15:44'),
(58, 11, '05:00:00', '23:00:00', 'tue', 1, 1, 0, '2026-03-30 10:15:44', '2026-03-30 10:15:44'),
(59, 11, '05:00:00', '23:00:00', 'wed', 1, 1, 0, '2026-03-30 10:15:44', '2026-03-30 10:15:44'),
(60, 11, '05:00:00', '23:00:00', 'thu', 1, 1, 0, '2026-03-30 10:15:44', '2026-03-30 10:15:44'),
(61, 11, '05:00:00', '23:00:00', 'fri', 1, 1, 0, '2026-03-30 10:15:44', '2026-03-30 10:15:44'),
(62, 11, '06:00:00', '20:00:00', 'sat', 1, 1, 0, '2026-03-30 10:15:44', '2026-03-30 10:15:44'),
(63, 11, '07:00:00', '18:00:00', 'sun', 1, 1, 0, '2026-03-30 10:15:44', '2026-03-30 10:15:44');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_notification`
--

DROP TABLE IF EXISTS `tbl_notification`;
CREATE TABLE IF NOT EXISTS `tbl_notification` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `title` varchar(255) DEFAULT NULL,
  `description` text,
  `sender_id` bigint DEFAULT NULL,
  `sender_type` enum('user','merchant') DEFAULT NULL,
  `receiver_id` bigint DEFAULT NULL,
  `receiver_type` enum('user','merchant') DEFAULT NULL,
  `is_read` tinyint(1) DEFAULT '0',
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3;

-- --------------------------------------------------------

--
-- Table structure for table `tbl_otp`
--

DROP TABLE IF EXISTS `tbl_otp`;
CREATE TABLE IF NOT EXISTS `tbl_otp` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `mobile_number` varchar(20) DEFAULT NULL,
  `otp_purpose` enum('signup','forgotpassword') DEFAULT NULL,
  `otp` varchar(10) DEFAULT NULL,
  `country_code` varchar(10) DEFAULT NULL,
  `expires_at` datetime DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`)
) ENGINE=MyISAM AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_otp`
--

INSERT INTO `tbl_otp` (`id`, `user_id`, `mobile_number`, `otp_purpose`, `otp`, `country_code`, `expires_at`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(6, 13, '9632587410', NULL, '5897', '+91', NULL, 1, 0, '2026-03-27 10:15:07', '2026-03-27 10:15:07'),
(7, 13, '9632587410', NULL, '1654', '+91', NULL, 1, 0, '2026-03-27 10:15:25', '2026-03-27 10:15:25'),
(8, 13, '9632587410', NULL, '4050', '+91', NULL, 1, 0, '2026-03-27 10:16:08', '2026-03-27 10:16:08'),
(9, 13, '9632587410', NULL, '7763', '+91', NULL, 1, 0, '2026-03-27 10:16:46', '2026-03-27 10:16:46'),
(10, 13, '9632587410', NULL, '2167', '+91', NULL, 1, 0, '2026-03-27 10:17:00', '2026-03-27 10:17:00'),
(11, 13, '9632587410', NULL, '1390', '+91', NULL, 1, 0, '2026-03-27 10:23:04', '2026-03-27 10:23:04'),
(12, 13, '9632587410', NULL, '1009', '+91', NULL, 1, 0, '2026-03-27 10:23:08', '2026-03-27 10:23:08'),
(13, 13, '9632587410', 'forgotpassword', '6602', '+91', NULL, 1, 0, '2026-03-27 10:23:55', '2026-03-27 10:29:13');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_user`
--

DROP TABLE IF EXISTS `tbl_user`;
CREATE TABLE IF NOT EXISTS `tbl_user` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `address` text,
  `dob` date DEFAULT NULL,
  `gender` enum('male','female','other') DEFAULT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `country_code` varchar(10) DEFAULT NULL,
  `mobile_number` varchar(20) DEFAULT NULL,
  `login_type` enum('G','A','F','S') DEFAULT NULL,
  `social_id` varchar(255) DEFAULT NULL,
  `step_no` int DEFAULT '1',
  `is_lock` tinyint(1) DEFAULT '0',
  `is_verified` tinyint(1) DEFAULT '0',
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_user`
--

INSERT INTO `tbl_user` (`id`, `email`, `password`, `first_name`, `last_name`, `address`, `dob`, `gender`, `profile_image`, `country_code`, `mobile_number`, `login_type`, `social_id`, `step_no`, `is_lock`, `is_verified`, `latitude`, `longitude`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(13, 'mahi@gmail.com', '99941a8015cd830b498cd9f0ddf4a500', 'rohan', 'singh', 'navarangpura', '2004-02-08', NULL, 'http://newimage.jpg', '+91', '9632587410', 'S', NULL, 4, 0, 1, 23.11856863, 72.53896638, 1, 0, '2026-03-27 09:54:09', '2026-03-31 13:13:28');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_user_device`
--

DROP TABLE IF EXISTS `tbl_user_device`;
CREATE TABLE IF NOT EXISTS `tbl_user_device` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `token` text,
  `device_token` text,
  `device_type` varchar(50) DEFAULT NULL,
  `device_name` varchar(100) DEFAULT NULL,
  `device_model` varchar(100) DEFAULT NULL,
  `os_version` varchar(50) DEFAULT NULL,
  `uuid` varchar(255) DEFAULT NULL,
  `ip` varchar(50) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`)
) ENGINE=MyISAM AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_user_device`
--

INSERT INTO `tbl_user_device` (`id`, `user_id`, `token`, `device_token`, `device_type`, `device_name`, `device_model`, `os_version`, `uuid`, `ip`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(7, 13, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxMywicm9sZSI6dHJ1ZSwiZW1haWwiOiJtYWhpQGdtYWlsLmNvbSIsImlhdCI6MTc3NDkzNjU3MSwiZXhwIjoxODA2NDcyNTcxfQ.eKr4OFd_G8yHdQFvTd8n-qh9QuYVslZrlv2xO044Ldk', 'def12345', 'A', 'Redmi note 8 pro ', 'SM-G991t', '15', '550e8400-e29b-41d4-a716-44665548000', '192.168.2.2', 1, 0, '2026-03-31 05:56:11', '2026-03-31 05:56:11'),
(6, 13, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxMywicm9sZSI6dHJ1ZSwiZW1haWwiOiJtYWhpQGdtYWlsLmNvbSIsImlhdCI6MTc3NDYxOTc0MiwiZXhwIjoxODA2MTU1NzQyfQ.gDW6GSp7vDVYT_nG91nc-ycqrYkK673IfxMup247BcA', 'def12345', 'A', 'Redmi note 8 pro ', 'SM-G991t', '15', '550e8400-e29b-41d4-a716-44665548000', '192.168.2.2', 1, 0, '2026-03-27 13:55:42', '2026-03-27 13:55:42'),
(5, 13, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxMywicm9sZSI6dHJ1ZSwiZW1haWwiOiJtYWhpQGdtYWlsLmNvbSIsImlhdCI6MTc3NDYxNTM3MSwiZXhwIjoxODA2MTUxMzcxfQ.bUCs6AzB8ypW3ob93ua7bHG3yGp_SOucMKRrPxrDKnc', 'def12345', 'A', 'Redmi note 8 pro ', 'SM-G991t', '15', '550e8400-e29b-41d4-a716-44665548000', '192.168.2.2', 1, 0, '2026-03-27 12:42:51', '2026-03-27 12:42:51');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_user_interest`
--

DROP TABLE IF EXISTS `tbl_user_interest`;
CREATE TABLE IF NOT EXISTS `tbl_user_interest` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `interest_id` bigint DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `interest_id` (`interest_id`)
) ENGINE=MyISAM AUTO_INCREMENT=111 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_user_interest`
--

INSERT INTO `tbl_user_interest` (`id`, `user_id`, `interest_id`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(110, 13, 9, 1, 0, '2026-03-27 12:42:51', '2026-03-27 12:42:51'),
(109, 13, 4, 1, 0, '2026-03-27 12:42:51', '2026-03-27 12:42:51'),
(108, 13, 3, 1, 0, '2026-03-27 12:42:51', '2026-03-27 12:42:51'),
(107, 13, 8, 1, 0, '2026-03-27 12:42:51', '2026-03-27 12:42:51'),
(106, 13, 6, 1, 0, '2026-03-27 12:42:51', '2026-03-27 12:42:51'),
(85, 20, 9, 1, 0, '2026-03-27 12:34:24', '2026-03-27 12:34:24'),
(84, 20, 4, 1, 0, '2026-03-27 12:34:24', '2026-03-27 12:34:24'),
(83, 20, 3, 1, 0, '2026-03-27 12:34:24', '2026-03-27 12:34:24'),
(82, 20, 8, 1, 0, '2026-03-27 12:34:24', '2026-03-27 12:34:24'),
(81, 20, 6, 1, 0, '2026-03-27 12:34:24', '2026-03-27 12:34:24');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_voucher`
--

DROP TABLE IF EXISTS `tbl_voucher`;
CREATE TABLE IF NOT EXISTS `tbl_voucher` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `merchant_id` bigint DEFAULT NULL,
  `voucher_name` varchar(255) DEFAULT NULL,
  `voucher_description` text,
  `voucher_code` varchar(100) DEFAULT NULL,
  `expiry_date` date DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `discount_type` enum('flat','percentage') DEFAULT NULL,
  `discount_amount` decimal(10,2) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `merchant_id` (`merchant_id`)
) ENGINE=MyISAM AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_voucher`
--

INSERT INTO `tbl_voucher` (`id`, `merchant_id`, `voucher_name`, `voucher_description`, `voucher_code`, `expiry_date`, `image`, `discount_type`, `discount_amount`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(1, 11, 'Updated Offer 30% Off', 'Now get 30% discount on items which is selected', 'SAVE30', '2026-11-30', 'https://example.com/new-image.png', 'percentage', 30.00, 0, 1, '2026-03-30 17:57:59', '2026-03-30 18:21:14'),
(2, 11, 'Flat 20% Off', 'Get 20% discount on all items', 'SAVE200', '2026-12-31', 'https://example.com/images/voucher.png', 'percentage', 20.00, 1, 0, '2026-03-30 18:01:07', '2026-03-30 18:01:07');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_voucher_favourite`
--

DROP TABLE IF EXISTS `tbl_voucher_favourite`;
CREATE TABLE IF NOT EXISTS `tbl_voucher_favourite` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `voucher_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `voucher_id` (`voucher_id`),
  KEY `user_id` (`user_id`)
) ENGINE=MyISAM AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `tbl_voucher_favourite`
--

INSERT INTO `tbl_voucher_favourite` (`id`, `voucher_id`, `user_id`, `is_active`, `is_delete`, `created_at`, `updated_at`) VALUES
(2, 2, 13, 1, 0, '2026-03-31 12:49:18', '2026-03-31 12:49:18');

-- --------------------------------------------------------

--
-- Table structure for table `tbl_voucher_redeemed`
--

DROP TABLE IF EXISTS `tbl_voucher_redeemed`;
CREATE TABLE IF NOT EXISTS `tbl_voucher_redeemed` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `voucher_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `is_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `voucher_id` (`voucher_id`),
  KEY `user_id` (`user_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb3;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
