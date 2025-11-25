// server/storage.ts
// 数据访问层（Repository）：只操作第一批 4 张表
// users / products / sales / salesItems

import { db } from "./db";
import {
  users,
  products,
  sales,
  salesItems,
} from "../shared/schema";
import { eq, inArray } from "drizzle-orm";

// 方便在本文件内部使用的类型（不导出到外面也可以）
type User = typeof users.$inferSelect;
type Product = typeof products.$inferSelect;
type Sale = typeof sales.$inferSelect;
type SalesItem = typeof salesItems.$inferSelect;
type NewProduct = typeof products.$inferInsert;

/* -------------------------------------------------------------------------- */
/*                                   Users                                    */
/* -------------------------------------------------------------------------- */

// 按邮箱查用户（给后面登录 / 权限用）
export async function getUserByEmail(email: string): Promise<User | undefined> {
  const rows = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  return rows[0];
}

/* -------------------------------------------------------------------------- */
/*                                  Products                                  */
/* -------------------------------------------------------------------------- */

// 获取商品列表（先简单限制 100 条）
export async function listProducts(): Promise<Product[]> {
  return db.select().from(products).limit(100);
}

// 按 ID 获取单个商品
export async function getProductById(id: number): Promise<Product | undefined> {
  const rows = await db
    .select()
    .from(products)
    .where(eq(products.id, id))
    .limit(1);

  return rows[0];
}

// 新建商品
export async function createProduct(input: {
  sku: string;
  name: string;
  costPrice: string;      // 前端可传字符串，例如 "3.50"
  sellingPrice: string;
  stockQuantity: number;
}): Promise<Product> {
  const newProduct: NewProduct = {
    sku: input.sku,
    name: input.name,
    costPrice: input.costPrice,
    sellingPrice: input.sellingPrice,
    stockQuantity: input.stockQuantity,
  };

  const [row] = await db.insert(products).values(newProduct).returning();
  return row;
}

// 更新商品库存（例如销售后扣减）
export async function updateProductStock(
  productId: number,
  newQuantity: number
): Promise<Product | undefined> {
  const [row] = await db
    .update(products)
    .set({ stockQuantity: newQuantity })
    .where(eq(products.id, productId))
    .returning();

  return row;
}

/* -------------------------------------------------------------------------- */
/*                                   Sales                                    */
/* -------------------------------------------------------------------------- */

// 查询最近的销售记录（不带明细）
export async function listSales(limit = 100): Promise<Sale[]> {
  return db.select().from(sales).limit(limit);
}

// 根据 saleId 查询该订单的所有明细行
export async function getSalesItemsBySaleId(saleId: number): Promise<SalesItem[]> {
  return db
    .select()
    .from(salesItems)
    .where(eq(salesItems.saleId, saleId));
}

// 一个简单的“销售 + 明细”结构类型（给前端用）
export interface SaleWithItems extends Sale {
  items: SalesItem[];
}

// 查询多笔订单及其明细
export async function listSalesWithItems(limit = 50): Promise<SaleWithItems[]> {
  const baseSales = await listSales(limit);
  if (baseSales.length === 0) return [];

  const saleIds = baseSales.map((s) => s.id);
  const items = await db
    .select()
    .from(salesItems)
    .where(inArray(salesItems.saleId, saleIds));

  const grouped: Record<number, SalesItem[]> = {};
  for (const item of items) {
    if (!grouped[item.saleId]) grouped[item.saleId] = [];
    grouped[item.saleId].push(item);
  }

  return baseSales.map((s) => ({
    ...s,
    items: grouped[s.id] ?? [],
  }));
}

/* -------------------------------------------------------------------------- */
/*                         创建一笔销售 + 多条明细行                           */
/* -------------------------------------------------------------------------- */

export interface CreateSaleItemInput {
  productId: number;
  quantity: number;
  unitPrice: string; // 价格用字符串，避免浮点误差
}

export interface CreateSaleInput {
  customerId?: number;
  items: CreateSaleItemInput[];
}

// 创建销售订单（主表 + 明细），并返回主表记录
export async function createSaleWithItems(
  input: CreateSaleInput
): Promise<Sale> {
  if (!input.items || input.items.length === 0) {
    throw new Error("Sale must contain at least one item");
  }

  // 计算订单总金额 & itemCount
  const totalAmountNumber = input.items.reduce(
    (sum, item) => sum + Number(item.unitPrice) * item.quantity,
    0
  );
  const itemCount = input.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // 使用事务：保证 sale + salesItems 一起成功或一起失败
  const result = await db.transaction(async (tx) => {
    // 1. 插入 sales 主表
    const [saleRow] = await tx
      .insert(sales)
      .values({
        customerId: input.customerId ?? null,
        totalAmount: String(totalAmountNumber),
        itemCount,
      })
      .returning();

    // 2. 插入 sales_items 明细
    const values = input.items.map((it) => ({
      saleId: saleRow.id,
      productId: it.productId,
      quantity: it.quantity,
      unitPrice: it.unitPrice,
    }));

    await tx.insert(salesItems).values(values);

    return saleRow;
  });

  return result;
}
