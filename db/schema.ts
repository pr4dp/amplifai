import {
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  integer,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const userRoles = ["admin", "user"] as const;

export type UserRole = (typeof userRoles)[number];
export const userRoleEnum = pgEnum("user_roles", userRoles);

export const Users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  role: userRoleEnum().notNull().default("user"),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  avatar: text("avatar").$default(
    () => "https://avatar.iran.liara.run/public/1"
  ),
});

export const companies = pgTable("companies", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  key_person: text("key_person").notNull(),
  revenue: integer("revenue").default(0),
  profit: integer("profit").default(0),
  ebitda: integer("ebitda").default(0),
  grossMargin: integer("grossMargin").default(0),
  insights: text("insights").array(),
});

// export const Posts = pgTable("posts", {
//   id: serial("id").primaryKey(),
//   title: text("title").notNull(),
//   content: text("content"),
//   createdBy: integer("user_id")
//     .notNull()
//     .references(() => Users.id),
//   createdAt: timestamp("created_at").defaultNow().notNull(),
//   updatedAt: timestamp("updated_at")
//     .defaultNow()
//     .notNull()
//     .$onUpdate(() => new Date()),
// });

// export const postsRelations = relations(Posts, ({ many }) => ({
//   comments: many(comments),
// }));

// export const comments = pgTable("comments", {
//   id: serial("id").primaryKey(),
//   content: text("content").notNull(),
//   postId: integer("post_id")
//     .notNull()
//     .references(() => Posts.id),
//   createdBy: integer("user_id")
//     .notNull()
//     .references(() => Posts.id),
//   createdAt: timestamp("created_at").defaultNow().notNull(),
//   updatedAt: timestamp("updated_at")
//     .defaultNow()
//     .notNull()
//     .$onUpdate(() => new Date()),
// });

// export const commentsRelations = relations(comments, ({ one }) => ({
//   post: one(Posts, {
//     fields: [comments.postId],
//     references: [Posts.id],
//   }),
// }));
