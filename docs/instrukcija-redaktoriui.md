# Kaip keisti svetainę DAUS

Svetainė: **https://daus-gamma.vercel.app**

Yra du būdai:

- **A. Turinio keitimas** (tekstai, nuotraukos, projektai) per svetainės redaktorių. Paprasčiausia, tinka daugumai pakeitimų.
- **B. Dizaino ar funkcijų keitimas** su Claude. Tinka, kai norite pakeisti, kaip svetainė atrodo ar veikia.

---

## A. Turinio keitimas

Tam Claude nereikia.

### Pirmą kartą

1. Atsiųsiu jums kvietimą el. paštu į svetainės redaktorių (Keystatic).
2. Paspauskite nuorodą laiške ir susikurkite slaptažodį.

### Kiekvieną kartą

1. Atsidarykite **https://daus-gamma.vercel.app/keystatic**
2. Prisijunkite savo el. paštu ir slaptažodžiu.
3. Kairėje pasirinkite, ką norite keisti:

| Skiltis | Ką joje galima keisti |
|---|---|
| **Projektai** | Projekto pavadinimas, trumpas užrašas, kategorija, vieta, metai, architektai, aprašymas, nuotraukos |
| **Projektų tvarka** | Projektų eilė sąraše. Tempkite projektus aukštyn ar žemyn |
| **Svetainės nustatymai** | Studijos aprašymas, el. paštas, telefonas, adresas |
| **Apie** | Puslapio „Apie“ tekstas ir nuotrauka |

4. Pakeiskite, ką reikia, ir paspauskite **Save** (išsaugoti).
5. Maždaug po minutės pakeitimai bus matomi svetainėje.

Redaktoriaus mygtukai yra angliškai (**Save**: išsaugoti, **Add**: pridėti, **Delete**: ištrinti), o laukų pavadinimai lietuviškai.

### Naujas projektas

1. **Projektai** → **Add** (pridėti).
2. Užpildykite bent šiuos laukus:
   - **Pavadinimas**, pvz. „Bernardo šiltnamis“
   - **Trumpas užrašas**, rodomas sąraše: tipas, adresas, miestas, be kablelių, pvz. „Šiltnamis Valakampiai Vilnius“
   - **Kategorija (privaloma)**: Gyvenamieji, Visuomeniniai arba Komerciniai
   - **Pagrindinė nuotrauka**
3. Jei turite, pridėkite **Situacijos schemą** (brėžinį, kur projektas yra mieste) ir **Galerijos** nuotraukas su aprašymais.
4. Naujas projektas iš pradžių svetainėje **nerodomas**. Kai viskas paruošta, pažymėkite **„Paskelbtas“** ir paspauskite **Save**.
5. Nueikite į **Projektų tvarka** ir nutempkite naują projektą į norimą vietą.

### Svarbu žinoti

- **Projekto adreso (slug) nekeiskite** ir nespauskite „Regenerate“. Pasikeitus adresui, senos nuorodos į projektą nebeveiks.
- **Spalvota nuotrauka sąraše**: jei pažymėta, projekto nuotrauka sąraše visada spalvota. Kitaip ji nespalvota ir nusispalvina tik užvedus pelę.
- Jei projekte trūksta pavadinimo, trumpo užrašo, kategorijos ar pagrindinės nuotraukos, svetainėje jis tiesiog **nebus rodomas**, o kiti projektai bus rodomi kaip įprasta. Patikrinkite, ar viskas užpildyta.
- Kad projektas nebebūtų rodomas, užtenka nuimti varnelę **„Paskelbtas“**. Trinti nereikia.
- Nuotraukas geriausia kelti **JPG** arba **PNG** formatu. iPhone nuotraukos (HEIC) nepalaikomos.

---

## B. Dizaino ar funkcijų keitimas su Claude

### Vieną kartą reikia

1. **Mokamo Claude plano** (Pro arba Max).
2. **GitHub paskyros.** Susikurkite ją adresu **https://github.com** ir atsiųskite man savo vartotojo vardą. Pakviesiu jus į projektą `vabalass/daus`, o jūs patvirtinkite kvietimą el. laiške.
3. Atsidarykite **https://claude.ai/code**, prijunkite savo GitHub paskyrą ir leiskite Claude pasiekti projektą `vabalass/daus`.

### Kiekvieną kartą

1. Atsidarykite **https://claude.ai/code** ir pasirinkite projektą **vabalass/daus**.
2. Lietuviškai parašykite, ką norite pakeisti. Pavyzdžiui:
   - „Puslapyje Apie nuotrauką perkelk į dešinę pusę.“
   - „Sąraše projektų pavadinimus padaryk šiek tiek didesnius.“
3. Claude padarys pakeitimą ir paruoš jį peržiūrai (tai vadinama „pull request“).
4. Praneškite man. Peržiūrėsiu ir patvirtinsiu, o po patvirtinimo pakeitimas maždaug po minutės bus svetainėje.

---

## Jei kas nors neveikia

Nieko nesugadinsite: kiekvienas pakeitimas išsaugomas, ir bet kurį galima atšaukti. Jei kas nors atrodo ne taip, tiesiog parašykite man.
