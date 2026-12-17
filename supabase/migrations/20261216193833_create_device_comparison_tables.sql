/*
# Készülék-összehasonlító alkalmazás adatbázisa

1. Új táblák
- `brands`: gyártók (Samsung, Apple, Xiaomi, stb.) — név, logó-szín, leírás.
- `devices`: készülékek (telefonmodellek) — márka, típus, megjelenés éve, ár,
  processzor, RAM, tárhely, akkumulátor, kijelző, kamera, súly, egyéb infók.
- `update_supports`: szoftverfrissítési időszakok készülékenként —
  operációs rendszer frissítések megjelenésének éve, biztonsági frissítések
  vége, gyártói garancia/frissítési szint leírása.
- `tips`: vásárlási/csere-tanácsok — cím, tartalom, kategória (csere, vásárlás,
  általános), akár készülékhez kötve, akár általános.

2. Biztonság
- Minden táblán RLS engedélyezve.
- Az alkalmazás bejelentkezés nélkül használható, ezért a szabályok
  `anon` + `authenticated` szerepekre vonatkoznak: bárki olvashatja az
  adatokat (nyilvános katalógus), írásra nincs szükség a felületről.
- GRANT: SELECT minden táblára az `anon` és `authenticated` szerepeknek.
- Indexek a gyakran szűrt oszlopokra (brand_id, device_id, category).
*/

CREATE TABLE IF NOT EXISTS brands (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  color text NOT NULL DEFAULT '#0EA5E9',
  description text NOT NULL DEFAULT '',
  country text NOT NULL DEFAULT '',
  founded integer,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS devices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id uuid NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
  name text NOT NULL,
  release_year integer NOT NULL,
  price_huf integer NOT NULL DEFAULT 0,
  processor text NOT NULL DEFAULT '',
  ram_gb integer NOT NULL DEFAULT 0,
  storage_gb integer NOT NULL DEFAULT 0,
  battery_mah integer NOT NULL DEFAULT 0,
  display text NOT NULL DEFAULT '',
  camera text NOT NULL DEFAULT '',
  weight_g integer NOT NULL DEFAULT 0,
  os text NOT NULL DEFAULT '',
  strengths text NOT NULL DEFAULT '',
  weaknesses text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (brand_id, name)
);

CREATE TABLE IF NOT EXISTS update_supports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id uuid NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
  os_updates_until integer NOT NULL,
  security_updates_until integer NOT NULL,
  os_label text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS tips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  body text NOT NULL,
  category text NOT NULL DEFAULT 'general',
  author text NOT NULL DEFAULT 'Szerkesztő',
  device_id uuid REFERENCES devices(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS devices_brand_idx ON devices (brand_id);
CREATE INDEX IF NOT EXISTS update_supports_device_idx ON update_supports (device_id);
CREATE INDEX IF NOT EXISTS tips_category_idx ON tips (category);

ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE devices ENABLE ROW LEVEL SECURITY;
ALTER TABLE update_supports ENABLE ROW LEVEL SECURITY;
ALTER TABLE tips ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON brands TO anon, authenticated;
GRANT SELECT ON devices TO anon, authenticated;
GRANT SELECT ON update_supports TO anon, authenticated;
GRANT SELECT ON tips TO anon, authenticated;

DROP POLICY IF EXISTS "brands_public_read" ON brands;
CREATE POLICY "brands_public_read" ON brands
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "devices_public_read" ON devices;
CREATE POLICY "devices_public_read" ON devices
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "update_supports_public_read" ON update_supports;
CREATE POLICY "update_supports_public_read" ON update_supports
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "tips_public_read" ON tips;
CREATE POLICY "tips_public_read" ON tips
FOR SELECT TO anon, authenticated USING (true);