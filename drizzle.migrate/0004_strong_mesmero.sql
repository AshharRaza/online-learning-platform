CREATE TABLE `payment_table` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`course_id` int NOT NULL,
	`course_name` varchar(255) NOT NULL,
	`amount` int NOT NULL,
	`status` enum('success','pending','failed') DEFAULT 'success',
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `payment_table_id` PRIMARY KEY(`id`)
);
