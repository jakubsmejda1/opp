Příklad 1: Třída Obdelnik
Vlastnosti: stranaA (number), stranaB (number).

Konstruktor: Přijme obě strany. Pokud je některá strana menší nebo rovna nule, tak vyvolá výjimku.

Metody:

obsah(): Vrátí a . b

obvod(): Vrátí 2 . (a + b)

jeCtverec(): Vrátí true, pokud jsou strany stejné, jinak false.

Cíl: Ukázat, že objekt o sobě může i něco „zjistit“ (je to čtverec?), nejen počítat hodnoty.

 

Příklad 2: Třída BankovniUcet 
Vlastnosti: majitel (string), zustatek (number).

Konstruktor: Nastaví majitele a počáteční vklad. Pokud je počáteční vklad záporný, vyvolá výjimku.

Metody:

vlozit(castka): Přičte peníze (pokud je částka kladná).

vybrat(castka): Odečte peníze. Pokud je částka vyšší než zůstatek, vyvolá výjimku („Nepovolené přečerpání!“).

Cíl: Procvičit si throw jako ochranu před nesmyslnými operacemi s penězi.

 

Příklad 3: Třída SkladoveZasoby
Vlastnosti: nazevZbozi (string), pocetKusu (number), cenaZaKus (number).

Konstruktor: Nastaví název, počet a cenu. Pokud je cena nebo počet záporný, vyvolá výjimku.

Metody:

prodat(mnozstvi): Odečte počet kusů. Pokud chce někdo koupit víc, než je na skladě, vyvolá výjimku („Nedostatečné zásoby!“).

vratCelkovouHodnotu(): Vynásobí počet kusů cenou a vrátí výsledek.

doplnitSklad(mnozstvi): Přičte kusy k aktuálnímu stavu.

Cíl: Procvičit si logiku „vstupů a výstupů“ v rámci jednoho objektu.

 

Příklad 4: Třída ZkouseniZak
Vlastnosti: jmeno (string), součetZnamek (number), pocetZnamek (number).

Konstruktor: Nastaví jméno žáka. Počáteční součet i počet známek je 0.

Metody:

pridejZnamku(znamka): Přičte známku k součtu a zvýší počet známek o 1. Pokud je známka jiná než 1, 2, 3, 4 nebo 5, vyvolá výjimku („Neplatná známka!“).

vypocitejPrumer(): Vrátí průměrnou známku. Pokud žák ještě nemá žádnou známku, vyvolá výjimku (dělení nulou!).

Cíl: Ukázat, jak this pomáhá udržovat statistiku (kumulovat hodnoty) v průběhu času.