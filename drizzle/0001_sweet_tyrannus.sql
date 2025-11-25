ALTER TABLE "alerts" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "categories" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "customers" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "financial_data" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "financial_recommendations" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "inventory_movements" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "pricing_recommendations" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "purchase_order_items" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "purchase_orders" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "sales_forecasts" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "suppliers" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "alerts" CASCADE;--> statement-breakpoint
DROP TABLE "categories" CASCADE;--> statement-breakpoint
DROP TABLE "customers" CASCADE;--> statement-breakpoint
DROP TABLE "financial_data" CASCADE;--> statement-breakpoint
DROP TABLE "financial_recommendations" CASCADE;--> statement-breakpoint
DROP TABLE "inventory_movements" CASCADE;--> statement-breakpoint
DROP TABLE "pricing_recommendations" CASCADE;--> statement-breakpoint
DROP TABLE "purchase_order_items" CASCADE;--> statement-breakpoint
DROP TABLE "purchase_orders" CASCADE;--> statement-breakpoint
DROP TABLE "sales_forecasts" CASCADE;--> statement-breakpoint
DROP TABLE "suppliers" CASCADE;--> statement-breakpoint
ALTER TABLE "products" DROP CONSTRAINT "products_sku_unique";--> statement-breakpoint
ALTER TABLE "users" DROP CONSTRAINT "users_email_unique";--> statement-breakpoint
ALTER TABLE "products" DROP COLUMN "category_id";--> statement-breakpoint
ALTER TABLE "products" DROP COLUMN "supplier_id";--> statement-breakpoint
ALTER TABLE "products" DROP COLUMN "unit";--> statement-breakpoint
ALTER TABLE "products" DROP COLUMN "barcode";--> statement-breakpoint
ALTER TABLE "products" DROP COLUMN "is_active";--> statement-breakpoint
ALTER TABLE "products" DROP COLUMN "created_at";--> statement-breakpoint
ALTER TABLE "sales" DROP COLUMN "payment_method";--> statement-breakpoint
ALTER TABLE "sales" DROP COLUMN "created_at";--> statement-breakpoint
ALTER TABLE "sales_items" DROP COLUMN "subtotal";--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "name";--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "created_at";