// server/routes.ts
// API Routes for SAMS2
// 包含第一批最核心功能：products + sales

import express from "express";
import {
  listProducts,
  createProduct,
  listSalesWithItems,
  createSaleWithItems,
} from "./storage";

const router = express.Router();

/* -------------------------------------------------------------------------- */
/*                                Health Check API                            */
/* -------------------------------------------------------------------------- */

// GET /api/health - 用于 AWS 部署测试，简单返回服务器状态
router.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

/* -------------------------------------------------------------------------- */
/*                                 Products API                               */
/* -------------------------------------------------------------------------- */

// GET /api/products - 获取商品列表
router.get("/api/products", async (req, res) => {
  try {
    const data = await listProducts();
    res.json(data);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// POST /api/products - 新建商品
router.post("/api/products", async (req, res) => {
  try {
    const product = await createProduct(req.body);
    res.status(201).json(product);
  } catch (err) {
    console.error("Error creating product:", err);
    res.status(500).json({ error: "Failed to create product" });
  }
});

/* -------------------------------------------------------------------------- */
/*                                   Sales API                                */
/* -------------------------------------------------------------------------- */

// GET /api/sales - 获取销售订单（含 items）
router.get("/api/sales", async (req, res) => {
  try {
    const data = await listSalesWithItems();
    res.json(data);
  } catch (err) {
    console.error("Error fetching sales:", err);
    res.status(500).json({ error: "Failed to fetch sales" });
  }
});

// POST /api/sales - 创建销售订单（主表 + 明细行）
router.post("/api/sales", async (req, res) => {
  try {
    const sale = await createSaleWithItems(req.body);
    res.status(201).json(sale);
  } catch (err) {
    console.error("Error creating sale:", err);
    res.status(500).json({ error: "Failed to create sale" });
  }
});

export default router;
