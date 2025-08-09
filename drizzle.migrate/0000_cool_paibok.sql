CREATE TABLE `online_course` (
	`id` int AUTO_INCREMENT NOT NULL,
	`thumbnail` varchar(500) NOT NULL,
	`course_title` varchar(255) NOT NULL,
	`description` varchar(1000) NOT NULL,
	`author_name` varchar(255) NOT NULL,
	`category` varchar(255) NOT NULL,
	`price` decimal(10,2) NOT NULL,
	`video_preview` json NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `online_course_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `register_table` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_name` varchar(255) NOT NULL,
	`email` varchar(255) NOT NULL,
	`password` varchar(255) NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `register_table_id` PRIMARY KEY(`id`),
	CONSTRAINT `register_table_email_unique` UNIQUE(`email`)
);
