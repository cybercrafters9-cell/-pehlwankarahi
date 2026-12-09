-- Migration 007: Add hero.plate4 slot for the 4th hero carousel background slide
INSERT IGNORE INTO site_slots (slot_key, section, label, alt_text, fallback_url, dish_id, sort_order)
VALUES (
  'hero.plate4',
  'Hero',
  'Hero Slide 4 (Shinwari Craft)',
  'Aromatic Shinwari karahi served hot',
  'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1800&q=85',
  NULL,
  4
);
