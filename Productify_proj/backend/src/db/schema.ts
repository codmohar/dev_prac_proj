import { pgTable, serial, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";



export const users = pgTable("users", {
    id: text("id").primaryKey(),
    email: text("email").notNull().unique(),
    name: text("name"),
    imageUrl: text("image_url"),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
    update_At: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),

});


export const products = pgTable("products", {
    id: uuid("id").defaultRandom().primaryKey(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    imageUrl: text("image_url").notNull(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    // john => 3 products
    // delete ur acc =>3 product deleted
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
    update_At: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),

});

export const comments = pgTable("comments", {
    id: uuid("id").defaultRandom().primaryKey(),
    content: text("content").notNull(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    productId: uuid("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});

// MAking user relations:
// A single user can have many products and many comments
// "many()" means a user can have multiple records

export const userRelations = relations(users, ({ many }) => ({
    products: many(products),
    comments: many(comments),
}));

// Product relations: a product can have multiple comments
//one() means a single related record,


export const productRelations = relations(products, ({ one, many }) => ({
    comments: many(comments),
    //fields:is the foreign key in this table,
    //referneces:th eprimary key colum in the related table
    user: one(users, { fields: [products.userId], references: [users.id] })
}));

//comments relation

export const commentsRelations = relations(comments, ({ one }) => ({
    // `comments.userId` is the foreign key,  `users.id` is the primary key
    user: one(users, { fields: [comments.userId], references: [users.id] }), // One comment → one user
    // `comments.productId` is the foreign key,  `products.id` is the primary key
    product: one(products, { fields: [comments.productId], references: [products.id] }), // One comment → one product
}));

// Type inference
export type User = typeof users.$inferSelect;    // used for existing users
export type NewUser = typeof users.$inferInsert;   //used fro new users,where some fields are mandatory

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;

export type Comment = typeof comments.$inferSelect;
export type NewComment = typeof comments.$inferInsert;