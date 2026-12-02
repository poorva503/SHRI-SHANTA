-- phpMyAdmin SQL Dump
-- version 2.9.2
-- http://www.phpmyadmin.net
-- 
-- Host: localhost
-- Generation Time: Apr 02, 2026 at 02:35 PM
-- Server version: 5.0.27
-- PHP Version: 5.2.1
-- 
-- Database: `hostel`
-- 

-- --------------------------------------------------------

-- 
-- Table structure for table `workers`
-- 

CREATE TABLE `workers` (
  `worker_id` int(11) NOT NULL auto_increment,
  `name` varchar(100) NOT NULL,
  `phone` varchar(15) NOT NULL,
  `category_id` int(11) NOT NULL,
  PRIMARY KEY  (`worker_id`),
  KEY `category_id` (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 AUTO_INCREMENT=8 ;

-- 
-- Dumping data for table `workers`
-- 

INSERT INTO `workers` (`worker_id`, `name`, `phone`, `category_id`) VALUES 
(4, 'Amit', '8583926623', 3),
(5, 'Reeta', '8583926623', 4),
(6, 'Rakesh', '8879785777', 2),
(7, 'Ajay', '6879995857', 1);

-- 
-- Constraints for dumped tables
-- 

-- 
-- Constraints for table `workers`
-- 
ALTER TABLE `workers`
  ADD CONSTRAINT `workers_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `complaint_categories` (`category_id`);
