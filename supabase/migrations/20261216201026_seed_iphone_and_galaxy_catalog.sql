/*
# Katalógus bővítés: teljes iPhone kínálat (6s-től) és Samsung Galaxy (J6-tól)

1. Új készülékek a `devices` táblában
- Minden iPhone modell az iPhone 6s-től az iPhone 17 szériáig (~36 új sor):
  6s, 6s Plus, SE (2016), 7, 7 Plus, 8, 8 Plus, X, XR, XS, XS Max, 11, 11 Pro,
  11 Pro Max, SE (2020), 12 mini/12/12 Pro/12 Pro Max, 13 mini/13/13 Pro/13 Pro Max,
  14 Plus/14 Pro/14 Pro Max, 15/15 Plus/15 Pro/15 Pro Max, 16 Plus/16 Pro/16 Pro Max/16e,
  17, Air, 17 Pro, 17 Pro Max.
- Samsung Galaxy modellek a Galaxy J6-tól felfelé (~14 új sor):
  J6, A50, A51, S9, S10, A52, A53, A54, S20, S21, S22, S23, Z Flip5, S25.
- Minden modellhez: megjelenés éve, hozzávetőleges jelenlegi/piaci ár, chip,
  memória, tárhely, akku, kijelző, kamera, súly, erősségek, gyengeségek.

2. Új sorok az `update_supports` táblában
- Minden új készülékhez operációs rendszer- és biztonsági frissítési határidő,
  frissítési szint megnevezés és rövid megjegyzés.

3. Módosított tábla
- Az `update_supports.device_id` oszlopra egyedi index készül, hogy a feltöltés
  idempotens legyen (újrafuttatáskor frissül, nem duplikálódik).
- Az iPhone 14 frissítési határideje egységesen 2028-ra módosul a sorozat többi
  tagjával egyezően.

4. Biztonság
- Nincs változás: a táblák már csak olvashatók (RLS + SELECT grant) a
  nyilvános katalógushoz, ez nem módosul.

Megjegyzés: az árak hozzávetőleges, tájékoztató jellegű magyarországi
használt/piaci árak; a frissítési dátumok a gyártói politikon alapulnak.
*/

CREATE UNIQUE INDEX IF NOT EXISTS update_supports_device_uniq ON update_supports (device_id);

UPDATE update_supports SET os_updates_until = 2028
WHERE device_id = 'aaaaaaa1-0000-0000-0000-000000000008' AND os_updates_until = 2027;

INSERT INTO devices (id, brand_id, name, release_year, price_huf, processor, ram_gb, storage_gb, battery_mah, display, camera, weight_g, os, strengths, weaknesses) VALUES
('aaaaaaa2-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'iPhone 6s', 2015, 45000, 'Apple A9', 2, 32, 1715, '4,7" LCD', '12 MP', 143, 'iOS 9-től', 'Kompakt méret, megbízható klasszikus', 'Nincs többé biztonsági frissítés, gyenge akku, elavult kamera'),
('aaaaaaa2-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 'iPhone 6s Plus', 2015, 55000, 'Apple A9', 2, 32, 2750, '5,5" LCD', '12 MP', 192, 'iOS 9-től', 'Nagy kijelző, hosszú akkuablak korához mérten', 'Lejárt frissítés, nehéz, lassú mai alkalmazásokhoz'),
('aaaaaaa2-0000-0000-0000-000000000003', '11111111-1111-1111-1111-111111111111', 'iPhone SE (2016)', 2016, 50000, 'Apple A9', 2, 32, 1624, '4" LCD', '12 MP', 113, 'iOS 9-től', 'Kicsi és könnyű, olcsó belépő', 'Lejárt frissítés, apró kijelző, gyenge akku'),
('aaaaaaa2-0000-0000-0000-000000000004', '11111111-1111-1111-1111-111111111111', 'iPhone 7', 2016, 60000, 'Apple A10 Fusion', 2, 32, 1960, '4,7" LCD', '12 MP', 138, 'iOS 10-től', 'Vízállóság, jack-mentes első generáció, jó hangszórók', 'Lejárt frissítés, kevés memória, gyenge akku'),
('aaaaaaa2-0000-0000-0000-000000000005', '11111111-1111-1111-1111-111111111111', 'iPhone 7 Plus', 2016, 80000, 'Apple A10 Fusion', 3, 32, 2900, '5,5" LCD', '12 MP kettős kamera', 188, 'iOS 10-től', 'Első dupla kamera, nagy akku', 'Lejárt frissítés, nehéz, lassú'),
('aaaaaaa2-0000-0000-0000-000000000006', '11111111-1111-1111-1111-111111111111', 'iPhone 8', 2017, 90000, 'Apple A11 Bionic', 2, 64, 1821, '4,7" LCD', '12 MP', 148, 'iOS 11-től', 'Vezeték nélküli töltés, frissítések 2024-ig', 'Apró kijelző, kevés memória, gyenge akku'),
('aaaaaaa2-0000-0000-0000-000000000007', '11111111-1111-1111-1111-111111111111', 'iPhone 8 Plus', 2017, 110000, 'Apple A11 Bionic', 3, 64, 2691, '5,5" LCD', '12 MP kettős kamera', 202, 'iOS 11-től', 'Nagyszerű kamera korához, nagy akku', 'Nehéz, nagy méret, csak 60 Hz'),
('aaaaaaa2-0000-0000-0000-000000000008', '11111111-1111-1111-1111-111111111111', 'iPhone X', 2017, 130000, 'Apple A11 Bionic', 3, 64, 2716, '5,8" OLED', '12 MP kettős kamera', 174, 'iOS 11-től', 'Első OLED és Face ID, kompakt forma', 'Lejárt OS-frissítés közelében, gyenge akku'),
('aaaaaaa2-0000-0000-0000-000000000009', '11111111-1111-1111-1111-111111111111', 'iPhone XR', 2018, 140000, 'Apple A12 Bionic', 3, 64, 2942, '6,1" LCD', '12 MP', 194, 'iOS 12-től', 'Nagy akku, jó ár-érték a használt piacon', 'LCD kijelző, nagy homlok, csak egy kamera'),
('aaaaaaa2-0000-0000-0000-000000000010', '11111111-1111-1111-1111-111111111111', 'iPhone XS', 2018, 150000, 'Apple A12 Bionic', 4, 64, 2658, '5,8" OLED', '12 MP kettős kamera', 177, 'iOS 12-től', 'Prémium OLED, vízállóság, kompakt', 'Kevés tárhely, gyenge akku'),
('aaaaaaa2-0000-0000-0000-000000000011', '11111111-1111-1111-1111-111111111111', 'iPhone XS Max', 2018, 180000, 'Apple A12 Bionic', 4, 64, 3174, '6,5" OLED', '12 MP kettős kamera', 208, 'iOS 12-től', 'Nagy OLED kijelző, jó akku', 'Nehéz, drága alkatrészek'),
('aaaaaaa2-0000-0000-0000-000000000012', '11111111-1111-1111-1111-111111111111', 'iPhone 11', 2019, 190000, 'Apple A13 Bionic', 4, 64, 3110, '6,1" LCD', '12 MP kettős kamera', 194, 'iOS 13-tól', 'Kiváló ár-érték, nagy akku, jó kamera', 'LCD kijelző, csak 60 Hz'),
('aaaaaaa2-0000-0000-0000-000000000013', '11111111-1111-1111-1111-111111111111', 'iPhone 11 Pro', 2019, 250000, 'Apple A13 Bionic', 4, 64, 3046, '5,8" OLED', '12 MP hármas kamera', 188, 'iOS 13-tól', 'Hármas kamera, OLED, kompakt Pro', 'Kevesebb tárhely, 60 Hz kijelző'),
('aaaaaaa2-0000-0000-0000-000000000014', '11111111-1111-1111-1111-111111111111', 'iPhone 11 Pro Max', 2019, 280000, 'Apple A13 Bionic', 4, 64, 3969, '6,5" OLED', '12 MP hármas kamera', 226, 'iOS 13-tól', 'Kiemelkedő akkumeddig, hármas kamera', 'Nehéz, drága'),
('aaaaaaa2-0000-0000-0000-000000000015', '11111111-1111-1111-1111-111111111111', 'iPhone SE (2020)', 2020, 120000, 'Apple A13 Bionic', 3, 64, 1821, '4,7" LCD', '12 MP', 148, 'iOS 13-tól', 'Olcsó, kompakt, gyors chip', 'Apró kijelző, gyenge akku, régi dizájn'),
('aaaaaaa2-0000-0000-0000-000000000016', '11111111-1111-1111-1111-111111111111', 'iPhone 12 mini', 2020, 180000, 'Apple A14 Bionic', 4, 64, 2227, '5,4" OLED', '12 MP kettős kamera', 135, 'iOS 14-től', 'Kicsi és modern, OLED, 5G', 'Gyenge akku, kicsi kijelző'),
('aaaaaaa2-0000-0000-0000-000000000017', '11111111-1111-1111-1111-111111111111', 'iPhone 12', 2020, 210000, 'Apple A14 Bionic', 4, 64, 2815, '6,1" OLED', '12 MP kettős kamera', 164, 'iOS 14-től', 'OLED, 5G, jó kamera, népszerű méret', '60 Hz kijelző, magenta akkuhasználat 5G-nél'),
('aaaaaaa2-0000-0000-0000-000000000018', '11111111-1111-1111-1111-111111111111', 'iPhone 12 Pro', 2020, 250000, 'Apple A14 Bionic', 6, 128, 2815, '6,1" OLED', '12 MP hármas kamera', 189, 'iOS 14-től', 'Hármas kamera, LiDAR, prémium anyagok', '60 Hz, gyenge akku nagy terhelésnél'),
('aaaaaaa2-0000-0000-0000-000000000019', '11111111-1111-1111-1111-111111111111', 'iPhone 12 Pro Max', 2020, 280000, 'Apple A14 Bionic', 6, 128, 3687, '6,7" OLED', '12 MP hármas kamera', 228, 'iOS 14-től', 'Legjobb kamera a szériában, nagy akku', 'Nehéz, nagy méret'),
('aaaaaaa2-0000-0000-0000-000000000020', '11111111-1111-1111-1111-111111111111', 'iPhone 13 mini', 2021, 220000, 'Apple A15 Bionic', 4, 128, 2438, '5,4" OLED', '12 MP kettős kamera', 141, 'iOS 15-től', 'Kicsi, gyors, jó akku méretéhez mérten', 'Apró kijelző, egykártya tárhely'),
('aaaaaaa2-0000-0000-0000-000000000021', '11111111-1111-1111-1111-111111111111', 'iPhone 13', 2021, 250000, 'Apple A15 Bionic', 4, 128, 3240, '6,1" OLED', '12 MP kettős kamera', 174, 'iOS 15-től', 'Nagy akku, kiváló kamera, népszerű', '60 Hz kijelző'),
('aaaaaaa2-0000-0000-0000-000000000022', '11111111-1111-1111-1111-111111111111', 'iPhone 13 Pro', 2021, 320000, 'Apple A15 Bionic', 6, 128, 3095, '6,1" OLED 120 Hz', '12 MP hármas kamera', 204, 'iOS 15-től', '120 Hz ProMotion, 3x teleobjektív', 'Nehéz, drága'),
('aaaaaaa2-0000-0000-0000-000000000023', '11111111-1111-1111-1111-111111111111', 'iPhone 13 Pro Max', 2021, 350000, 'Apple A15 Bionic', 6, 128, 4352, '6,7" OLED 120 Hz', '12 MP hármas kamera', 240, 'iOS 15-től', 'Kiemelkedő akkumeddig, 120 Hz', 'Nagyon nehéz, drága'),
('aaaaaaa2-0000-0000-0000-000000000024', '11111111-1111-1111-1111-111111111111', 'iPhone 14 Plus', 2022, 300000, 'Apple A15 Bionic', 6, 128, 4325, '6,7" OLED', '12 MP kettős kamera', 203, 'iOS 16-tól', 'Hatalmas akku, könnyű nagy kijelzőhöz', '60 Hz kijelző, régi chip'),
('aaaaaaa2-0000-0000-0000-000000000025', '11111111-1111-1111-1111-111111111111', 'iPhone 14 Pro', 2022, 400000, 'Apple A16 Bionic', 6, 128, 3200, '6,1" OLED 120 Hz', '48 MP hármas kamera', 206, 'iOS 16-tól', 'Dynamic Island, 48 MP kamera, Always-On', 'Gyenge akku nagy terhelésnél, nehéz'),
('aaaaaaa2-0000-0000-0000-000000000026', '11111111-1111-1111-1111-111111111111', 'iPhone 14 Pro Max', 2022, 430000, 'Apple A16 Bionic', 6, 128, 4323, '6,7" OLED 120 Hz', '48 MP hármas kamera', 240, 'iOS 16-tól', 'Nagy akku, legjobb kamera', 'Nagyon nehéz, drága'),
('aaaaaaa2-0000-0000-0000-000000000027', '11111111-1111-1111-1111-111111111111', 'iPhone 15', 2023, 350000, 'Apple A16 Bionic', 6, 128, 3349, '6,1" OLED', '48 MP kettős kamera', 171, 'iOS 17-től', 'USB-C, Dynamic Island, 48 MP', '60 Hz kijelző'),
('aaaaaaa2-0000-0000-0000-000000000028', '11111111-1111-1111-1111-111111111111', 'iPhone 15 Plus', 2023, 380000, 'Apple A16 Bionic', 6, 128, 4383, '6,7" OLED', '48 MP kettős kamera', 201, 'iOS 17-től', 'Nagy akku, könnyű', '60 Hz kijelző'),
('aaaaaaa2-0000-0000-0000-000000000029', '11111111-1111-1111-1111-111111111111', 'iPhone 15 Pro', 2023, 480000, 'Apple A17 Pro', 8, 256, 3274, '6,1" OLED 120 Hz', '48 MP hármas kamera', 187, 'iOS 17-től', 'Titán váz, USB-C, Action gomb', 'Drága, melegszik nagy terhelésnél'),
('aaaaaaa2-0000-0000-0000-000000000030', '11111111-1111-1111-1111-111111111111', 'iPhone 15 Pro Max', 2023, 520000, 'Apple A17 Pro', 8, 256, 4441, '6,7" OLED 120 Hz', '48 MP hármas kamera 5x zoom', 221, 'iOS 17-től', '5x zoom, nagy akku, titán', 'Magas ár'),
('aaaaaaa2-0000-0000-0000-000000000031', '11111111-1111-1111-1111-111111111111', 'iPhone 16 Plus', 2024, 430000, 'Apple A18', 8, 128, 4674, '6,7" OLED 60 Hz', '48 MP kettős kamera', 199, 'iOS 18-tól', 'Hatalmas akku, modern chip', '60 Hz kijelző'),
('aaaaaaa2-0000-0000-0000-000000000032', '11111111-1111-1111-1111-111111111111', 'iPhone 16 Pro', 2024, 560000, 'Apple A18 Pro', 8, 128, 3582, '6,3" OLED 120 Hz', '48 MP hármas kamera', 199, 'iOS 18-tól', 'Kamera gomb, 4K 120 fps videó', 'Magas ár'),
('aaaaaaa2-0000-0000-0000-000000000033', '11111111-1111-1111-1111-111111111111', 'iPhone 16 Pro Max', 2024, 600000, 'Apple A18 Pro', 8, 256, 4685, '6,9" OLED 120 Hz', '48 MP hármas kamera', 227, 'iOS 18-tól', 'Legnagyobb kijelző, legjobb akku', 'Nagyon drága, nehéz'),
('aaaaaaa2-0000-0000-0000-000000000034', '11111111-1111-1111-1111-111111111111', 'iPhone 16e', 2025, 290000, 'Apple A18', 8, 128, 4005, '6,1" OLED 60 Hz', '48 MP', 167, 'iOS 18-tól', 'Olcsóbb belépő az új chiphez', 'Egyetlen kamera, 60 Hz'),
('aaaaaaa2-0000-0000-0000-000000000035', '11111111-1111-1111-1111-111111111111', 'iPhone 17', 2025, 500000, 'Apple A19', 8, 256, 3600, '6,3" OLED 120 Hz', '48 MP kettős kamera', 177, 'iOS 26-tól', '120 Hz alapáron, nagyobb akku', 'Magas ár'),
('aaaaaaa2-0000-0000-0000-000000000036', '11111111-1111-1111-1111-111111111111', 'iPhone Air', 2025, 590000, 'Apple A19 Pro', 8, 256, 3140, '6,5" OLED 120 Hz', '48 MP', 165, 'iOS 26-tól', 'Rendkívül vékony és könnyű', 'Gyengébb akku, egyetlen kamera, drága'),
('aaaaaaa2-0000-0000-0000-000000000037', '11111111-1111-1111-1111-111111111111', 'iPhone 17 Pro', 2025, 650000, 'Apple A19 Pro', 12, 256, 4250, '6,3" OLED 120 Hz', '48 MP hármas kamera', 206, 'iOS 26-tól', 'Leggyorsabb chip, 8K videó', 'Magas ár'),
('aaaaaaa2-0000-0000-0000-000000000038', '11111111-1111-1111-1111-111111111111', 'iPhone 17 Pro Max', 2025, 700000, 'Apple A19 Pro', 12, 256, 5080, '6,9" OLED 120 Hz', '48 MP hármas kamera', 233, 'iOS 26-tól', 'Legjobb mindenben: kijelző, akku, kamera', 'Legdrágább modell'),
('aaaaaaa3-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', 'Galaxy J6', 2018, 70000, 'Exynos 7870', 3, 32, 3000, '5,6" Super AMOLED', '13 MP', 154, 'Android 8', 'AMOLED kijelző áron alul, könnyű', 'Lejárt frissítés, kevés memória, gyenge kamera'),
('aaaaaaa3-0000-0000-0000-000000000002', '22222222-2222-2222-2222-222222222222', 'Galaxy A50', 2019, 90000, 'Exynos 9610', 4, 64, 4000, '6,4" AMOLED', '25 MP hármas kamera', 166, 'Android 9', 'Nagyszerű kijelző, ujjlenyomat-olvasó a kijelzőn', 'Lejárt frissítés, közepes teljesítmény'),
('aaaaaaa3-0000-0000-0000-000000000003', '22222222-2222-2222-2222-222222222222', 'Galaxy A51', 2019, 100000, 'Exynos 9611', 4, 128, 4000, '6,5" AMOLED', '48 MP hármas kamera', 172, 'Android 10', 'Nagy tárhely, jó kijelző', 'Lassú chip, lejárt OS-frissítés közelében'),
('aaaaaaa3-0000-0000-0000-000000000004', '22222222-2222-2222-2222-222222222222', 'Galaxy S9', 2018, 90000, 'Exynos 9810', 4, 64, 3000, '5,8" AMOLED', '12 MP', 163, 'Android 8', 'Kompakt csúcstelefon, kiváló kijelző', 'Lejárt frissítés, gyenge akku'),
('aaaaaaa3-0000-0000-0000-000000000005', '22222222-2222-2222-2222-222222222222', 'Galaxy S10', 2019, 130000, 'Exynos 9820', 8, 128, 3400, '6,1" AMOLED', '12 MP hármas kamera', 157, 'Android 9', 'Kiváló kijelző, kompakt, teleobjektív', 'Lejárt OS-frissítés, közepes akku'),
('aaaaaaa3-0000-0000-0000-000000000006', '22222222-2222-2222-2222-222222222222', 'Galaxy A52', 2021, 130000, 'Snapdragon 720G', 6, 128, 4500, '6,5" AMOLED 120 Hz', '64 MP hármas kamera', 189, 'Android 11', 'Vízállóság, jó kamera, 120 Hz', 'Közepes teljesítmény'),
('aaaaaaa3-0000-0000-0000-000000000007', '22222222-2222-2222-2222-222222222222', 'Galaxy A53', 2022, 140000, 'Exynos 1280', 6, 128, 5000, '6,5" AMOLED 120 Hz', '64 MP hármas kamera', 189, 'Android 12', 'Nagy akku, hosszú frissítés középkategóriában', 'Lassú töltés, közepes chip'),
('aaaaaaa3-0000-0000-0000-000000000008', '22222222-2222-2222-2222-222222222222', 'Galaxy A54', 2023, 160000, 'Exynos 1380', 8, 128, 5000, '6,4" AMOLED 120 Hz', '50 MP hármas kamera', 202, 'Android 13', 'Kiváló ár-érték, 4 nagy frissítés', 'Lassú töltés, nincs adapter a dobozban'),
('aaaaaaa3-0000-0000-0000-000000000009', '22222222-2222-2222-2222-222222222222', 'Galaxy S20', 2020, 180000, 'Exynos 990', 8, 128, 4000, '6,2" AMOLED 120 Hz', '12 MP hármas kamera', 163, 'Android 10', 'Kompakt csúcstelefon, 120 Hz, teleobjektív', 'Gyenge akku, lejárt frissítés közelében'),
('aaaaaaa3-0000-0000-0000-000000000010', '22222222-2222-2222-2222-222222222222', 'Galaxy S21', 2021, 220000, 'Exynos 2100', 8, 128, 4000, '6,2" AMOLED 120 Hz', '12 MP hármas kamera', 169, 'Android 11', 'Kompakt, gyors, jó kamera', 'Plastik hátlap, közepes akku'),
('aaaaaaa3-0000-0000-0000-000000000011', '22222222-2222-2222-2222-222222222222', 'Galaxy S22', 2022, 250000, 'Exynos 2200 / Snapdragon 8 Gen 1', 8, 128, 3700, '6,1" AMOLED 120 Hz', '50 MP hármas kamera', 167, 'Android 12', 'Kompakt csúcs, üveg-fém dizájn', 'Gyenge akku, melegszik'),
('aaaaaaa3-0000-0000-0000-000000000012', '22222222-2222-2222-2222-222222222222', 'Galaxy S23', 2023, 300000, 'Snapdragon 8 Gen 2', 8, 128, 3900, '6,1" AMOLED 120 Hz', '50 MP hármas kamera', 168, 'Android 13', 'Kiváló teljesítmény kompakt méretben, jó akku', 'Lassabb töltés'),
('aaaaaaa3-0000-0000-0000-000000000013', '22222222-2222-2222-2222-222222222222', 'Galaxy Z Flip5', 2023, 250000, 'Snapdragon 8 Gen 2', 8, 256, 3700, '6,7" hajtható AMOLED 120 Hz', '12 MP kettős kamera', 187, 'Android 13', 'Hajtható, zsebméret, nagy külső kijelző', 'Gyengébb akku, hajtás sérülékenysége'),
('aaaaaaa3-0000-0000-0000-000000000014', '22222222-2222-2222-2222-222222222222', 'Galaxy S25', 2025, 380000, 'Snapdragon 8 Elite', 12, 256, 4000, '6,2" AMOLED 120 Hz', '50 MP hármas kamera', 162, 'Android 15', '7 év frissítés, kompakt csúcs, nagy teljesítmény', 'Magas ár')
ON CONFLICT (id) DO NOTHING;

INSERT INTO update_supports (device_id, os_updates_until, security_updates_until, os_label, notes)
SELECT v.device_id, v.os_until, v.sec_until, v.os_label, v.notes
FROM (VALUES
  ('aaaaaaa2-0000-0000-0000-000000000001'::uuid, 2021, 2023, 'iOS 9-től, utoljára iOS 15', 'Az iPhone 6s az iOS 15-öt kapta meg utoljára, a biztonsági frissítések 2023-ban végződtek.'),
  ('aaaaaaa2-0000-0000-0000-000000000002'::uuid, 2021, 2023, 'iOS 9-től, utoljára iOS 15', 'Ugyanaz a támogatás, mint az iPhone 6s esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000003'::uuid, 2021, 2023, 'iOS 9-től, utoljára iOS 15', 'Az első SE modell támogatása 2023-ban zárult.'),
  ('aaaaaaa2-0000-0000-0000-000000000004'::uuid, 2021, 2023, 'iOS 10-től, utoljára iOS 15', 'Az iPhone 7 is az iOS 15-nél zárta a nagy frissítéseket.'),
  ('aaaaaaa2-0000-0000-0000-000000000005'::uuid, 2021, 2023, 'iOS 10-től, utoljára iOS 15', 'Ugyanaz a támogatás, mint az iPhone 7 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000006'::uuid, 2022, 2024, 'iOS 11-től, utoljára iOS 16', 'Az iPhone 8 az iOS 16-ot kapta meg utoljára.'),
  ('aaaaaaa2-0000-0000-0000-000000000007'::uuid, 2022, 2024, 'iOS 11-től, utoljára iOS 16', 'Ugyanaz a támogatás, mint az iPhone 8 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000008'::uuid, 2022, 2024, 'iOS 11-től, utoljára iOS 16', 'Az iPhone X utolsó nagy frissítése az iOS 16 volt.'),
  ('aaaaaaa2-0000-0000-0000-000000000009'::uuid, 2025, 2026, 'iOS 12-től, utoljára iOS 18', 'Az iPhone XR az iOS 18-cal zárta a nagy frissítéseket.'),
  ('aaaaaaa2-0000-0000-0000-000000000010'::uuid, 2025, 2026, 'iOS 12-től, utoljára iOS 18', 'Az XS széria támogatása az iOS 18-cal végződik.'),
  ('aaaaaaa2-0000-0000-0000-000000000011'::uuid, 2025, 2026, 'iOS 12-től, utoljára iOS 18', 'Ugyanaz a támogatás, mint az iPhone XS esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000012'::uuid, 2026, 2027, 'iOS 13-tól, utoljára iOS 26', 'Az iPhone 11 még kapja az iOS 26-ot, a biztonsági frissítések ezután folytatódnak.'),
  ('aaaaaaa2-0000-0000-0000-000000000013'::uuid, 2026, 2027, 'iOS 13-tól, utoljára iOS 26', 'Ugyanaz a támogatás, mint az iPhone 11 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000014'::uuid, 2026, 2027, 'iOS 13-tól, utoljára iOS 26', 'Ugyanaz a támogatás, mint az iPhone 11 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000015'::uuid, 2026, 2027, 'iOS 13-tól, utoljára iOS 26', 'A második SE modell is az iOS 26-ot kapja meg.'),
  ('aaaaaaa2-0000-0000-0000-000000000016'::uuid, 2027, 2028, 'iOS 14-től', 'A 12-es széria kb. 2027-ig kap új iOS verziókat.'),
  ('aaaaaaa2-0000-0000-0000-000000000017'::uuid, 2027, 2028, 'iOS 14-től', 'A Samsung-politikához hasonlóan kb. 7 évig támogatott.'),
  ('aaaaaaa2-0000-0000-0000-000000000018'::uuid, 2027, 2028, 'iOS 14-től', 'Ugyanaz a támogatás, mint az iPhone 12 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000019'::uuid, 2027, 2028, 'iOS 14-től', 'Ugyanaz a támogatás, mint az iPhone 12 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000020'::uuid, 2028, 2029, 'iOS 15-től', 'A 13-as széria kb. 2028-ig kap új verziókat.'),
  ('aaaaaaa2-0000-0000-0000-000000000021'::uuid, 2028, 2029, 'iOS 15-től', 'Az iPhone 13 a legnépszerűbb használt iPhone a hosszú támogatás miatt.'),
  ('aaaaaaa2-0000-0000-0000-000000000022'::uuid, 2028, 2029, 'iOS 15-től', 'Ugyanaz a támogatás, mint az iPhone 13 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000023'::uuid, 2028, 2029, 'iOS 15-től', 'Ugyanaz a támogatás, mint az iPhone 13 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000024'::uuid, 2028, 2029, 'iOS 16-tól', 'A 14-es szériára jellemzően 6-7 év támogatás jár.'),
  ('aaaaaaa2-0000-0000-0000-000000000025'::uuid, 2028, 2029, 'iOS 16-tól', 'Ugyanaz a támogatás, mint az iPhone 14 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000026'::uuid, 2028, 2029, 'iOS 16-tól', 'Ugyanaz a támogatás, mint az iPhone 14 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000027'::uuid, 2029, 2031, 'iOS 17-től', 'Az iPhone 15 kb. 2029-ig kap új verziókat, a biztonsági frissítések tovább tartanak.'),
  ('aaaaaaa2-0000-0000-0000-000000000028'::uuid, 2029, 2031, 'iOS 17-től', 'Ugyanaz a támogatás, mint az iPhone 15 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000029'::uuid, 2030, 2031, 'iOS 17-től', 'A Pro modellek jellemzően egy évvel tovább kapnak nagy frissítést.'),
  ('aaaaaaa2-0000-0000-0000-000000000030'::uuid, 2030, 2031, 'iOS 17-től', 'Ugyanaz a támogatás, mint az iPhone 15 Pro esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000031'::uuid, 2031, 2033, 'iOS 18-tól', 'Ugyanaz a támogatás, mint az iPhone 16 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000032'::uuid, 2031, 2033, 'iOS 18-tól', 'A 16 Pro szériája 7 évig kap nagy frissítést.'),
  ('aaaaaaa2-0000-0000-0000-000000000033'::uuid, 2031, 2033, 'iOS 18-tól', 'Ugyanaz a támogatás, mint az iPhone 16 Pro esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000034'::uuid, 2031, 2033, 'iOS 18-tól', 'Ugyanaz a támogatás, mint az iPhone 16 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000035'::uuid, 2032, 2034, 'iOS 26-tól', 'A 17-es széria 7 évnél is hosszabb támogatásra számíthat.'),
  ('aaaaaaa2-0000-0000-0000-000000000036'::uuid, 2032, 2034, 'iOS 26-tól', 'Ugyanaz a támogatás, mint az iPhone 17 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000037'::uuid, 2032, 2034, 'iOS 26-tól', 'Ugyanaz a támogatás, mint az iPhone 17 esetén.'),
  ('aaaaaaa2-0000-0000-0000-000000000038'::uuid, 2032, 2034, 'iOS 26-tól', 'A legújabb csúcsmodell a leghosszabb támogatással.'),
  ('aaaaaaa3-0000-0000-0000-000000000001'::uuid, 2020, 2021, 'Android 8-tól, utoljára Android 10', 'A Galaxy J6 támogatása már lejárt, cseréje javasolt.'),
  ('aaaaaaa3-0000-0000-0000-000000000002'::uuid, 2021, 2022, 'Android 9-től, utoljára Android 11', 'Az A50 támogatása lejárt, biztonsági kockázatot jelenthet.'),
  ('aaaaaaa3-0000-0000-0000-000000000003'::uuid, 2022, 2023, 'Android 10-től, utoljára Android 12', 'Az A51 kb. 3 nagy frissítést kapott.'),
  ('aaaaaaa3-0000-0000-0000-000000000004'::uuid, 2021, 2022, 'Android 8-tól, utoljára Android 10', 'A Galaxy S9 támogatása lejárt.'),
  ('aaaaaaa3-0000-0000-0000-000000000005'::uuid, 2022, 2023, 'Android 9-től, utoljára Android 12', 'Az S10 három nagy frissítést kapott.'),
  ('aaaaaaa3-0000-0000-0000-000000000006'::uuid, 2024, 2025, 'Android 11-től, 3 nagy verzió', 'Az A52 szériája 3 nagy frissítést és 4 év biztonsági frissítést kapott.'),
  ('aaaaaaa3-0000-0000-0000-000000000007'::uuid, 2025, 2026, 'Android 12-től, 4 nagy verzió', 'Az A53-ra már 4 nagy frissítést vállalt a Samsung.'),
  ('aaaaaaa3-0000-0000-0000-000000000008'::uuid, 2027, 2028, 'Android 13-tól, 4 nagy verzió', 'Az A54 4 nagy frissítést és 5 év biztonsági frissítést kap.'),
  ('aaaaaaa3-0000-0000-0000-000000000009'::uuid, 2023, 2024, 'Android 10-től, 3 nagy verzió', 'Az S20 támogatása hamarosan lejár, érdemes cserélni.'),
  ('aaaaaaa3-0000-0000-0000-000000000010'::uuid, 2024, 2025, 'Android 11-től, 3 nagy verzió', 'Az S21 3 nagy frissítést és 4 év biztonsági frissítést kapott.'),
  ('aaaaaaa3-0000-0000-0000-000000000011'::uuid, 2025, 2026, 'Android 12-től, 4 nagy verzió', 'Az S22-re 4 nagy frissítés és 5 év biztonsági frissítés jár.'),
  ('aaaaaaa3-0000-0000-0000-000000000012'::uuid, 2027, 2028, 'Android 13-tól, 4 nagy verzió', 'Az S23 4 nagy frissítést és 5 év biztonsági frissítést kap.'),
  ('aaaaaaa3-0000-0000-0000-000000000013'::uuid, 2027, 2028, 'Android 13-tól, 4 nagy verzió', 'A Z Flip5 ugyanazt a támogatást kapja, mint az S23.'),
  ('aaaaaaa3-0000-0000-0000-000000000014'::uuid, 2032, 2032, 'Android 15-től, 7 nagy verzió', 'A 2025-ös Samsung csúcstelefonokra 7 év teljes támogatás jár.')
) AS v(device_id, os_until, sec_until, os_label, notes)
WHERE NOT EXISTS (SELECT 1 FROM update_supports u WHERE u.device_id = v.device_id);