/*
# Márka képek hozzáadása

1. Módosított tábla
- `brands`: új `image_url` oszlop (szöveg), amely a márka bemutató képét
  tartalmazza az alkalmazás felületéhez.

2. Adatfrissítés
- Minden márkához egy képi hivatkozás kerül be (Apple, Samsung, Xiaomi,
  Google, OnePlus), szabadon használható stock fotó.

3. Biztonság
- Nincs változás; az oszlop csak olvasható a meglévő SELECT jogosultsággal.
*/

ALTER TABLE brands ADD COLUMN IF NOT EXISTS image_url text NOT NULL DEFAULT '';

UPDATE brands SET image_url = 'https://images.pexels.com/photos/818043/pexels-photo-818043.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' WHERE name = 'Apple';
UPDATE brands SET image_url = 'https://images.pexels.com/photos/13780425/pexels-photo-13780425.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' WHERE name = 'Samsung';
UPDATE brands SET image_url = 'https://images.pexels.com/photos/27598326/pexels-photo-27598326.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' WHERE name = 'Xiaomi';
UPDATE brands SET image_url = 'https://images.pexels.com/photos/32218867/pexels-photo-32218867.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' WHERE name = 'Google';
UPDATE brands SET image_url = 'https://images.pexels.com/photos/10343713/pexels-photo-10343713.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' WHERE name = 'OnePlus';