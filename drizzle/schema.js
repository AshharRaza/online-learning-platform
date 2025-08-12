import { relations, sql } from "drizzle-orm";
import { text } from "drizzle-orm/gel-core";
import {
  mysqlTable,
  int,
  varchar,
  decimal,
  json,
  timestamp,foreignKey,
  serial, datetime, mysqlEnum 
} from "drizzle-orm/mysql-core";

export const courses = mysqlTable("online_course", {
  id: int("id").autoincrement().primaryKey(),

  thumbnail: varchar("thumbnail", { length: 500 }).notNull(),
  courseTitle: varchar("course_title", { length: 255 }).notNull(),
  description: varchar("description", { length: 1000 }).notNull(),
  authorName: varchar("author_name", { length: 255 }).notNull(),
  category: varchar("category", { length: 255 }).notNull(),

  price: decimal("price", { precision: 10, scale: 2 }).notNull(),

  videoPreview: json("video_preview").notNull(), // array of objects

 userId: int("user_id")
    .notNull()
    .references(() => admin.id, { onDelete: "cascade" }), // foreign key reference

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
})



export const register = mysqlTable("register_table",{

  id: int("id").autoincrement().primaryKey(),
  name: varchar("user_name",{length:255}).notNull(),
  email: varchar("email",{length:255}).notNull().unique(),
  password: varchar("password",{length:255}).notNull(),
   createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
})


export const admin = mysqlTable("admin_table", {
  id: int("id").autoincrement().primaryKey(),

  name: varchar("name", { length: 255 }).notNull(),

  email: varchar("email", { length: 255 }).notNull().unique(),

  password: varchar("password", { length: 500 }).notNull(),

  company: varchar("company", { length: 255 }).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const paymentTable = mysqlTable("payment_table", {
  id: serial("id").primaryKey(), // auto-incrementing primary key
  userId: int("user_id").notNull(),
  courseId: int("course_id").notNull(),
  courseName: varchar("course_name", { length: 255 }).notNull(),
  amount: int("amount").notNull(),
  status: mysqlEnum("status", ['success', 'pending', 'failed']).default('success'),
  createdAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const Comment = mysqlTable("comment_table",{
  id: serial("id").primaryKey(),
  text: varchar("comment",{length: 1024}).notNull()
})


export const adminRelation = relations(admin, ({ many }) => ({
  AdminCourse: many(courses),
}));
export const courseRelation = relations(courses,({one}) => ({
  admin_table: one(admin,{
    fields: [courses.userId],
    references: [admin.id]
  })
}))

export const sessionTable = mysqlTable("session_table",{

  id: int().autoincrement().primaryKey(),
  userId: int("user_id").notNull().references(() => register.id,{onDelete: "cascade"}),
  userAgent: text("user_agent"),
  ip: varchar({length: 255}),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
})

export const registerRelation = relations(register,({many}) => ({

  sessions : many(sessionTable)
}))

export const sessionsRelation = relations(sessionTable,({one}) => ({

  register_table: one(register,{
    fields:[sessionTable.userId],
    references: [register.id]
  })
}))


//  userId: int("user_id")
//     .notNull()
//     .references(() => admin.id, { onDelete: "cascade" }),