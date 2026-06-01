# VRCafe Takenlijst

Een simpele takenlijst app gemaakt voor VRCafe Haarlem. Gebouwd met HTML, CSS en JavaScript.

## Wat kan het?

- Taken toevoegen met een categorie (Werk, Studie, Games, Persoonlijk, Fitness)
- Taken afvinken als ze klaar zijn
- Taken bewerken of verwijderen
- Filteren op: alles, actief of voltooid
- Filteren per categorie via de zijbalk
- Werkt ook op mobiel (hamburger menu)
- Taken worden opgeslagen in localStorage (blijven staan na herladen)

## Bestanden

vr-todo/
├── index.html
├── css/
│   ├── style.css        # alle stijlen
│   └── responsive.css   # tablet en desktop aanpassingen
├── js/
│   ├── todo.js          # taken logica (toevoegen, verwijderen, opslaan)
│   ├── ui.js            # taken weergeven in de pagina
│   └── script.js        # knoppen en events
└── assets/
    └── images/

## Hoe gebruiken?

Gewoon `index.html` openen in je browser. Geen installatie nodig.

## Gemaakt met

- HTML, CSS, JavaScript (geen frameworks)
- Google Fonts (Rubik)
- localStorage voor opslag
