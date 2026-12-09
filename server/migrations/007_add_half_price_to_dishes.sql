-- Migration 007: Add optional half_price column to dishes for separate Half KG / Full KG rates
ALTER TABLE dishes
  ADD COLUMN IF NOT EXISTS half_price INT NULL AFTER price;
