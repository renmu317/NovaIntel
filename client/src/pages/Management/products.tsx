import { useState } from "react";
import type { FormEvent } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";

// 与后端 / shared/schema.ts 对应的前端 Product 类型
type Product = {
  id: number;
  sku: string;
  name: string;
  costPrice: string;      // 后端 numeric → JSON 一般是字符串
  sellingPrice: string;
  stockQuantity: number;
};

type NewProductInput = {
  sku: string;
  name: string;
  costPrice: string;
  sellingPrice: string;
  stockQuantity: number;
};

// ---------- API 调用 ----------

async function fetchProducts(): Promise<Product[]> {
  const res = await fetch("/api/products");
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  return res.json();
}

async function createProductRequest(
  input: NewProductInput
): Promise<Product> {
  const res = await fetch("/api/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to create product");
  }

  return res.json();
}

// ---------- 页面组件 ----------

export default function ProductsPage() {
  const queryClient = useQueryClient();

  // 列表查询
  const {
    data: products,
    isLoading,
    isError,
    error,
  } = useQuery<Product[], Error>({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  // 新建商品表单状态
  const [form, setForm] = useState<NewProductInput>({
    sku: "",
    name: "",
    costPrice: "",
    sellingPrice: "",
    stockQuantity: 0,
  });

  const createMutation = useMutation({
    mutationFn: createProductRequest,
    onSuccess: () => {
      // 成功后刷新列表 & 清空表单
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setForm({
        sku: "",
        name: "",
        costPrice: "",
        sellingPrice: "",
        stockQuantity: 0,
      });
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.sku || !form.name) return;
    createMutation.mutate(form);
  };

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      {/* 顶部：标题区 */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">Products（商品管理）</h1>
        <p className="text-sm text-muted-foreground">
          管理超市商品的 SKU、成本、售价和库存。数据来自 PostgreSQL + Drizzle。
        </p>
      </div>

      {/* 新建商品表单 */}
      <Card>
        <CardHeader>
          <CardTitle>新增商品</CardTitle>
          <CardDescription>
            在这里添加一个新的 SKU，保存后会写入 Neon PostgreSQL。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium">SKU</label>
              <Input
                value={form.sku}
                onChange={(e) =>
                  setForm((f) => ({ ...f, sku: e.target.value }))
                }
                placeholder="例如：SKU-001"
                required
              />
            </div>

            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-xs font-medium">名称</label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="例如：富士苹果 3lb"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium">成本价</label>
              <Input
                type="number"
                step="0.01"
                value={form.costPrice}
                onChange={(e) =>
                  setForm((f) => ({ ...f, costPrice: e.target.value }))
                }
                placeholder="1.20"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium">售价</label>
              <Input
                type="number"
                step="0.01"
                value={form.sellingPrice}
                onChange={(e) =>
                  setForm((f) => ({ ...f, sellingPrice: e.target.value }))
                }
                placeholder="1.99"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium">库存数量</label>
              <Input
                type="number"
                value={form.stockQuantity}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    stockQuantity: Number(e.target.value) || 0,
                  }))
                }
                placeholder="100"
              />
            </div>

            <div className="md:col-span-5 flex justify-end">
              <Button type="submit" disabled={createMutation.isPending}>
                {createMutation.isPending ? "保存中…" : "保存商品"}
              </Button>
            </div>

            {createMutation.isError && (
              <p className="text-xs text-destructive">
                {(createMutation.error as Error)?.message ||
                  "创建商品失败，请稍后再试。"}
              </p>
            )}
          </form>
        </CardContent>
      </Card>

      {/* 商品列表 */}
      <Card>
        <CardHeader>
          <CardTitle>商品列表</CardTitle>
          <CardDescription>从 /api/products 实时读取的商品数据。</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && <p>加载中…</p>}
          {isError && (
            <p className="text-destructive">
              加载失败：{(error as Error)?.message}
            </p>
          )}

          {!isLoading && !isError && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU</TableHead>
                  <TableHead>名称</TableHead>
                  <TableHead className="text-right">成本价</TableHead>
                  <TableHead className="text-right">售价</TableHead>
                  <TableHead className="text-right">库存</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products && products.length > 0 ? (
                  products.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell>{p.sku}</TableCell>
                      <TableCell>{p.name}</TableCell>
                      <TableCell className="text-right">
                        ${p.costPrice}
                      </TableCell>
                      <TableCell className="text-right">
                        ${p.sellingPrice}
                      </TableCell>
                      <TableCell className="text-right">
                        {p.stockQuantity}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-sm">
                      目前还没有商品，请先在上方添加一个。
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

