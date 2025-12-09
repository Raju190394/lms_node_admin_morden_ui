-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 09, 2025 at 01:49 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `master_admin_panel`
--

-- --------------------------------------------------------

--
-- Table structure for table `activity_logs`
--

CREATE TABLE `activity_logs` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `role` varchar(50) NOT NULL,
  `action` varchar(50) NOT NULL,
  `module` varchar(50) NOT NULL,
  `description` text DEFAULT NULL,
  `ipAddress` varchar(45) DEFAULT NULL,
  `userAgent` text DEFAULT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `activity_logs`
--

INSERT INTO `activity_logs` (`id`, `userId`, `name`, `role`, `action`, `module`, `description`, `ipAddress`, `userAgent`, `created_at`) VALUES
(1, 1, 'Super Administrator', 'super_admin', 'LOGIN', 'Auth', 'User logged in successfully', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36', '2025-12-09 12:43:43.584'),
(2, 1, 'Super Administrator', 'super_admin', 'LOGIN', 'Auth', 'User logged in successfully', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36', '2025-12-09 12:43:58.822');

-- --------------------------------------------------------

--
-- Table structure for table `attendances`
--

CREATE TABLE `attendances` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `date` date NOT NULL,
  `checkIn` datetime(3) NOT NULL,
  `checkOut` datetime(3) DEFAULT NULL,
  `location` text NOT NULL,
  `photo` varchar(255) NOT NULL,
  `status` varchar(191) NOT NULL DEFAULT 'present',
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `type` varchar(191) NOT NULL DEFAULT 'info',
  `read` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `notifications`
--

INSERT INTO `notifications` (`id`, `userId`, `title`, `message`, `type`, `read`, `created_at`) VALUES
(2, 2, 'New User Registered', 'User tEST (user) has been created by Administrator.', 'success', 1, '2025-12-05 09:56:38.362'),
(4, 2, 'New User Registered', 'User Test (user) has been created by Super Administrator.', 'success', 1, '2025-12-05 09:58:17.419'),
(6, 2, 'New User Registered', 'User Test1 (user) has been created by Administrator.', 'success', 1, '2025-12-05 10:02:01.183'),
(8, 2, 'New User Registered', 'User Testqq (user) has been created by Administrator.', 'success', 0, '2025-12-05 10:03:05.013');

-- --------------------------------------------------------

--
-- Table structure for table `qualifications`
--

CREATE TABLE `qualifications` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `code` varchar(50) DEFAULT NULL,
  `status` varchar(191) NOT NULL DEFAULT 'active',
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `qualifications`
--

INSERT INTO `qualifications` (`id`, `name`, `code`, `status`, `created_at`, `updated_at`) VALUES
(1, 'B Tech', 'BTECH', 'active', '2025-12-06 08:25:55.758', '2025-12-06 08:25:55.758'),
(2, 'BCA', 'BCA', 'active', '2025-12-06 09:02:30.041', '2025-12-06 09:02:30.041');

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

CREATE TABLE `settings` (
  `id` int(11) NOT NULL,
  `appName` varchar(255) NOT NULL,
  `supportEmail` varchar(255) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `settings`
--

INSERT INTO `settings` (`id`, `appName`, `supportEmail`, `createdAt`, `updatedAt`) VALUES
(1, 'Admin Panel', 'support@example.com', '2025-12-05 08:31:41.555', '2025-12-05 08:48:35.825');

-- --------------------------------------------------------

--
-- Table structure for table `students`
--

CREATE TABLE `students` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `fatherName` varchar(255) NOT NULL,
  `gender` varchar(50) NOT NULL,
  `courses` text NOT NULL,
  `mobileNo` varchar(20) NOT NULL,
  `photo` varchar(255) DEFAULT NULL,
  `documents` text DEFAULT NULL,
  `address` text NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL,
  `totalAmount` double NOT NULL DEFAULT 0,
  `qualificationId` int(11) DEFAULT NULL,
  `deleted_at` datetime(3) DEFAULT NULL,
  `status` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `students`
--

INSERT INTO `students` (`id`, `name`, `fatherName`, `gender`, `courses`, `mobileNo`, `photo`, `documents`, `address`, `created_at`, `updated_at`, `totalAmount`, `qualificationId`, `deleted_at`, `status`) VALUES
(1, 'Test', 'Test', 'Male', '[\"Full Stack Web Development\",\"Digital Marketing\",\"Data Science\",\"Graphic Design\",\"Mobile App Development\"]', '7894555587', 'photo-1765006817233-210516452.jpg', 'documents-1765006817233-63115655.jpg', 'test address', '2025-12-06 07:40:17.240', '2025-12-06 10:45:16.120', 102000, 1, NULL, 1);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','admin','super_admin') NOT NULL DEFAULT 'user',
  `status` enum('active','inactive') NOT NULL DEFAULT 'active',
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL,
  `avatar` varchar(255) DEFAULT NULL,
  `faceData` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `status`, `created_at`, `updated_at`, `avatar`, `faceData`) VALUES
(1, 'Super Administrator', 'superadmin@admin.com', '$2a$10$WPcW/G3evuwVm13ZL9EuJOy4NyyVEsY/A46OKDzG08UglxR.32Rpa', 'super_admin', 'active', '2025-12-04 12:28:27.318', '2025-12-09 11:44:19.591', 'uploads/avatars/avatar-1765006338827-608231735.jpg', NULL),
(2, 'Administrator', 'admin@admin.com', '$2a$10$yJvEtQ3./AcL9UGm9Rkmn.I.LxxOjOArliPxm2FeVMul2y9jdLgya', 'admin', 'active', '2025-12-04 12:28:27.411', '2025-12-09 11:44:19.735', NULL, NULL),
(3, 'Regular User', 'user@example.com', '$2a$10$ZvvsYzSmWViR0viCw3wkN.HzlBrq75dw6SmNsLdTlmI1jQeSfNjPG', 'user', 'active', '2025-12-04 12:28:27.505', '2025-12-09 11:44:19.861', NULL, NULL),
(5, 'Test1', 'test@email.com', '$2a$10$qKXDP0XFbt4cS5M5KC2J4eeVoN7QkW0O7pfoKRkQnnIMJp9Vf6nwK', 'user', 'inactive', '2025-12-05 05:38:17.544', '2025-12-05 06:19:25.206', NULL, NULL),
(6, 'tEST', 'sdcvdsjv@gmsdi.com', '$2a$10$m3z0.4mcVJF8/jAJWDj6tOZffqUnf8PQlhTUyy1zcobRIEk0p2wDy', 'user', 'active', '2025-12-05 09:56:38.324', '2025-12-05 09:56:38.324', NULL, NULL),
(7, 'Test', 'sawdsdfcsd@gg.chh', '$2a$10$u96ihwnEJKAqafPxa.BOCegJXro0xdMaQjpOcFJXDTteS6vpn3a56', 'user', 'inactive', '2025-12-05 09:58:17.402', '2025-12-05 10:02:30.692', NULL, NULL),
(8, 'Test1', 'test@test.com', '$2a$10$qfR2Lj7YDnxwVvo3uBow3eCx55idptWFp/muKDPSfWjfCAttMT2nO', 'user', 'inactive', '2025-12-05 10:02:01.164', '2025-12-05 10:02:23.494', NULL, NULL),
(9, 'Testqq', 'test@texthdc.com', '$2a$10$LZMkfRjQTwln1iVzlWH9weauS6yn.48XplGsMfM6s9zvZXDMGoI3q', 'user', 'active', '2025-12-05 10:03:04.996', '2025-12-05 10:03:04.996', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `_prisma_migrations`
--

CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) NOT NULL,
  `checksum` varchar(64) NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) NOT NULL,
  `logs` text DEFAULT NULL,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `applied_steps_count` int(10) UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `_prisma_migrations`
--

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('179f2914-3aa6-49e8-8675-2df611fbaaf6', 'ec14f7fd66e36c988b6c0f48cde78edd4321fe6745eb8d8796b13c742998db6f', '2025-12-05 09:49:01.950', '20251205094901_add_notifications', NULL, NULL, '2025-12-05 09:49:01.871', 1),
('5cad3dfe-4a91-4366-bd38-32a9388cc711', '0c7f2980495d0fc1a9773a3c27e0141053e5bce72ecb5cc79cbab68aeebaca21', '2025-12-05 08:19:10.309', '20251205081910_init_settings', NULL, NULL, '2025-12-05 08:19:10.297', 1),
('7f76eb67-d578-4a36-86c8-5f6c9036b25f', 'd897e839531f3f5df5cf555bccec1ddd94286b38637d7264aef515345bf23e57', '2025-12-05 05:16:27.062', '20251205051627_add_avatar_field', NULL, NULL, '2025-12-05 05:16:27.053', 1),
('c53d185b-32f2-41bb-a381-716b7b876925', 'd883fe639dd65cbe3b48073886fe88dc5d463d2adb7791fde1c608b6bdd60ed8', '2025-12-04 12:28:24.877', '20251204122824_master_admin', NULL, NULL, '2025-12-04 12:28:24.847', 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `activity_logs`
--
ALTER TABLE `activity_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `activity_logs_userId_idx` (`userId`),
  ADD KEY `activity_logs_action_idx` (`action`),
  ADD KEY `activity_logs_module_idx` (`module`),
  ADD KEY `activity_logs_created_at_idx` (`created_at`);

--
-- Indexes for table `attendances`
--
ALTER TABLE `attendances`
  ADD PRIMARY KEY (`id`),
  ADD KEY `attendances_userId_idx` (`userId`),
  ADD KEY `attendances_date_idx` (`date`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `notifications_userId_idx` (`userId`);

--
-- Indexes for table `qualifications`
--
ALTER TABLE `qualifications`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `qualifications_name_key` (`name`);

--
-- Indexes for table `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `students`
--
ALTER TABLE `students`
  ADD PRIMARY KEY (`id`),
  ADD KEY `students_qualificationId_idx` (`qualificationId`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_key` (`email`);

--
-- Indexes for table `_prisma_migrations`
--
ALTER TABLE `_prisma_migrations`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `activity_logs`
--
ALTER TABLE `activity_logs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `attendances`
--
ALTER TABLE `attendances`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `qualifications`
--
ALTER TABLE `qualifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `settings`
--
ALTER TABLE `settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `students`
--
ALTER TABLE `students`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `activity_logs`
--
ALTER TABLE `activity_logs`
  ADD CONSTRAINT `activity_logs_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `attendances`
--
ALTER TABLE `attendances`
  ADD CONSTRAINT `attendances_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `notifications_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `students`
--
ALTER TABLE `students`
  ADD CONSTRAINT `students_qualificationId_fkey` FOREIGN KEY (`qualificationId`) REFERENCES `qualifications` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
