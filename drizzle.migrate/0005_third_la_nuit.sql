CREATE TABLE `comment_table` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`comment` varchar(1024) NOT NULL,
	CONSTRAINT `comment_table_id` PRIMARY KEY(`id`)
);
