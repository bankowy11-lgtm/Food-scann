# FoodScan Pro - Instrukcja instalacji na Androida

## 📱 Jak zainstalować aplikację na telefonie Android

### Metoda 1: Instalacja przez Chrome (zalecana)

1. **Prześlij pliki na hosting**
   - Musisz umieścić 5 plików na serwerze internetowym:
     - `index.html` - aplikacja
     - `manifest.json` - manifest PWA
     - `sw.js` - service worker
     - `icon.svg` - ikona aplikacji
     - `icon-maskable.svg` - ikona adaptacyjna dla Androida
   - Możesz użyć darmowych serwisów jak:
     - GitHub Pages (github.com)
     - Netlify (netlify.com)
     - Vercel (vercel.com)

2. **Otwórz stronę w Chrome na telefonie**
   - Wejdź na adres URL twojej aplikacji
   - Na przykład: `https://twoja-nazwa.github.io/foodscan/`

3. **Zainstaluj aplikację**
   - Chrome automatycznie wykryje, że to aplikacja PWA
   - Zobaczysz banner "Dodaj FoodScan Pro do ekranu głównego"
   - Kliknij "Dodaj" lub "Zainstaluj"
   - Aplikacja pojawi się na ekranie głównym jak zwykła aplikacja!

### Metoda 2: Ręczne dodanie do ekranu głównego

1. Otwórz stronę w Chrome
2. Kliknij menu (3 kropki) w prawym górnym rogu
3. Wybierz "Dodaj do ekranu głównego"
4. Wpisz nazwę (np. "FoodScan")
5. Kliknij "Dodaj"

---

## 🚀 Szybka instalacja - GitHub Pages (krok po kroku)

### 1. Utwórz konto na GitHub
- Wejdź na github.com
- Zarejestruj darmowe konto

### 2. Utwórz nowe repozytorium
- Kliknij "New repository"
- Nazwa: `foodscan` (lub dowolna)
- Zaznacz "Public"
- Kliknij "Create repository"

### 3. Prześlij pliki
- Kliknij "uploading an existing file"
- Przeciągnij wszystkie 5 plików:
  - `index.html`
  - `manifest.json`
  - `sw.js`
  - `icon.svg`
  - `icon-maskable.svg`
- Kliknij "Commit changes"

### 4. Włącz GitHub Pages
- Wejdź w Settings repozytorium
- Przewiń do sekcji "Pages"
- Source: wybierz "main" branch
- Kliknij "Save"
- Po chwili zobaczysz link do aplikacji!

### 5. Zainstaluj na telefonie
- Skopiuj link (np. `https://twoja-nazwa.github.io/foodscan/`)
- Otwórz w Chrome na telefonie
- Zainstaluj jak opisano wyżej

---

## ✨ Funkcje aplikacji

✅ **Skanowanie kodów kreskowych** - kamera lub wpisanie kodu
✅ **Informacje o produktach** - kalorie, składniki, alergeny
✅ **Historia skanów** - ostatnie 20 produktów
✅ **Ulubione** - zapisuj swoje produkty
✅ **Działanie offline** - dane cache'owane lokalnie
✅ **Ocena zdrowotna** - skala 0-100
✅ **Profesjonalna ikona** - ładna ikona na ekranie głównym

---

## 🔧 Rozwiązywanie problemów

**Aplikacja nie pojawia się na ekranie głównym?**
- Upewnij się, że używasz przeglądarki Chrome
- Sprawdź czy wszystkie 3 pliki są na serwerze
- Poczekaj chwilę i odśwież stronę

**Nie mogę zeskanować kodu kreskowego?**
- Upewnij się, że Chrome ma dostęp do kamery
- Sprawdź uprawnienia aplikacji w ustawieniach telefonu

**Kody kreskowe nie działają?**
- Aplikacja używa bazy OpenFoodFacts
- Nie wszystkie produkty są w bazie
- Możesz spróbować wpisać kod ręcznie

---

## 📝 Wymagania

- Telefon z Androidem 5.0+
- Przeglądarka Chrome (najnowsza wersja)
- Połączenie z internetem (do skanowania)
- Dostęp do kamery (do skanowania kodów)

---

## 💡 Wskazówki

- Po zainstalowaniu aplikacja działa jak natywna aplikacja Android
- Możesz ją uruchomić z ekranu głównego
- Działa w trybie offline dla wcześniej zeskanowanych produktów
- Wszystkie dane są przechowywane lokalnie na telefonie

---

Miłego korzystania! 🍎
