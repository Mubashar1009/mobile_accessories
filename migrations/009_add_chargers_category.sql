-- UP
-- Adds 'chargers' (wall and DC car chargers) to product_category.
-- Mirrors the Category enum in src/types/product/index.ts
ALTER TYPE public.product_category ADD VALUE IF NOT EXISTS 'chargers';

-- DOWN
-- No rollback: Postgres cannot drop a single value from an enum type.
