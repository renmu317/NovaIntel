// shared/schema.ts
// 第一批核心业务表：users, products, sales, salesItems

import {
  pgTable,
  serial,
  varchar,
  integer,
  numeric,
} from "drizzle-orm/pg-core";

/**
 * users 表
 * - 来自 PDF：id, email, role (CEO/Manager/Procurement)
 */
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull(),
  role: varchar("role", { length: 50 }).notNull(), // CEO / Manager / Procurement
});

/**
 * products 表
 * - 来自 PDF：id, sku, name, costPrice, sellingPrice, stockQuantity
 */
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  sku: varchar("sku", { length: 64 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),

  // 成本价
  costPrice: numeric("cost_price", { precision: 10, scale: 2 }).notNull(),

  // 售价
  sellingPrice: numeric("selling_price", { precision: 10, scale: 2 }).notNull(),

  // 当前库存数量
  stockQuantity: integer("stock_quantity").notNull().default(0),
});

/**
 * sales 表
 * - 来自 PDF：id, customerId, totalAmount, itemCount
 *   注意：这里先只建字段，不加外键约束（customers 之后单独一批补）
 */
export const sales = pgTable("sales", {
  id: serial("id").primaryKey(),

  // 会员 / 顾客 ID，可为空（游客购买）
  customerId: integer("customer_id"),

  // 订单总金额
  totalAmount: numeric("total_amount", { precision: 12, scale: 2 })
    .notNull()
    .default("0"),

  // 订单包含的商品件数
  itemCount: integer("item_count").notNull().default(0),
});

/**
 * salesItems 表
 * - 来自 PDF：id, saleId, productId, quantity, unitPrice
 *   对应销售明细行
 */
export const salesItems = pgTable("sales_items", {
  id: serial("id").primaryKey(),

  // 对应 sales.id
  saleId: integer("sale_id").notNull(),

  // 对应 products.id
  productId: integer("product_id").notNull(),

  // 数量
  quantity: integer("quantity").notNull(),

  // 成交单价
  unitPrice: numeric("unit_price", { precision: 10, scale: 2 }).notNull(),
});

// ---------- 方便后端 / 前端共用的 TypeScript 类型 ----------

export type User = typeof users.$inferSelect;
export type Product = typeof products.$inferSelect;
export type Sale = typeof sales.$inferSelect;
export type SalesItem = typeof salesItems.$inferSelect;
