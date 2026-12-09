import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users_table", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  age: int().notNull(),
  email: text().notNull().unique(),
  password: text().notNull(),
  createdAt: text("created_at").default("CURRENT_TIMESTAMP"),
});

export const todos = sqliteTable("todos_table", {
  id: int().primaryKey({ autoIncrement: true }),
  userId: int("user_id")
    .notNull()
    .references(() => usersTable.id, { onDelete: "cascade" }),
  description: text().notNull(),
  status: text().notNull().default("Pending"),
  createdAt: text("created_at").default("CURRENT_TIMESTAMP"),
});