CREATE TABLE `session_table` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`user_agent` text,
	`ip` varchar(255),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `session_table_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `session_table` ADD CONSTRAINT `session_table_user_id_register_table_id_fk` FOREIGN KEY (`user_id`) REFERENCES `register_table`(`id`) ON DELETE cascade ON UPDATE no action;