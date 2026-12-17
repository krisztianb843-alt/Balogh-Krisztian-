# Project memory

## Product intent & audience

- „Készülék Bölcső": magyar nyelvű telefon-összehasonlító és csere-tanácsadó alkalmazás (Vite + React).
- Fő funkciók: készülék-összehasonlítás, frissítési időszakok követése (OS + biztonsági frissítések lejárata), csere-megérdemlőség számítás indokokkal, tudástár, és új: **Felismerés** fül — beírt készüléknév alapján beazonosítás, adatok megjelenítése, hasonló készülékek felkínálása és 3 konkrét csere-javaslat (jelölve, melyik a javasolt csere).
- Katalógus kibővítve: minden iPhone az iPhone 6s-től a 17-es szériáig, Samsung Galaxy modellek a J6-tól a S25-ig — összesen ~61 készülék, árinformációval, frissítési határidővel, erősségekkel/gyengeségekkel. J6 alatti (régebbi) készülékek szándékosan nincsenek benne.
- Célközönség: magyar nyelvű laikus felhasználók, akik készülékváltásról döntenek.

## Brand personality & voice

- Segítőkész, tanácsadó hangnem; UI és tartalom magyar nyelvű.
- Konkrét, indokolt ajánlások (pl. „Még ~5 év frissítés", „Frissítés lejárt").

## Visual design & UX direction

- Öt fő fül: Összehasonlítás, Frissítések, Csere-tanács, Tudástár, Felismerés.
- Összehasonlítás: egymás melletti spec-táblázat (ár, CPU, memória, akku, kijelző, kamera, súly, frissítés vége), jobb értékek kiemelése, erősségek/gyengeségek listája.
- Felismerés fül: név-bevitel → beazonosítás → készülékadatok + frissítési állapot → csere-javaslatok + hasonló készülékek egy kattintással; innen átugrás a csere-tanácsba.
- Frissítési státusz vizuálisan (hátralévő idő / lejárt jelölés), gyártói frissítési politika megjelenítése.
- Tech stack: Tailwind, lucide-react, `@/` path alias — részletek a `.bolt/prompt`-ban.

## Decisions, constraints & rationale

- Adatok Supabase-ben: márkák, készülékek, frissítési időszakok, tanácsok.
- Seed bővítve 61 készülékre (Apple + Samsung fókusz); régebbi, J6/6s alatti modellek kiszűrve a felhasználó kérésére.
- Tudástár tanácsai: mikor cseréljünk, akku-egészség, régi telefon eladása, tárhelyválasztás, támogatási időszak.
- Minden korábbi első verziós funkció (összehasonlítás, frissítések, csere-tanács, tudástár) megmaradt; a Felismerés a csere-tanáccsal integrált.
- Ismert javítások: csere-tanács modal ismétlődő megjelenése javítva; iPhone 16 leírás elírása javítva.

## Open questions & assumptions

- Az új 61-es katalógus frissítési dátumainak és árainak pontossága ellenőrizendő.
- Felismerés: pontos név-egyeztetés vagy fuzz illesztés / más márkák (Xiaomi, Google, OnePlus) támogatása később?
- Visszatérő kérdés: admin felület vagy adatbeviteli lehetőség új készülékekhez?
- Más készülékkategóriák (tablet, okóra) szóba jöhetnek-e?