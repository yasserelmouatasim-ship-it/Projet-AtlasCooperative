# Atlas Gestion

Extract the entire folder and open index.html in a browser. No build or installation is required. Keep internet access for Chart.js, QRCode.js and the web fonts.

## Where to edit

- index.html contains the login form, main layout and file loading order.
- css/ contains styles by area. For the sidebar photo, edit sidebar.css.
- assets/ contains the four images.
- js/pages/ contains one file per screen, named after its menu entry.
- js/ui/ handles navigation, page selection, reusable tables, notifications, search and modals.
- js/core/ defines roles, icons, translations, settings and sounds.
- js/data/ contains the sample records and calculations.
- js/auth/ handles providers, login, sessions and profile selection.
- js/main.js starts the application.

The scripts share global names with inline HTML event handlers. Keep their order in index.html and load main.js last. Image URLs in CSS are relative to the css folder.

This is a demonstration with fictional data. Local login runs in the browser.
