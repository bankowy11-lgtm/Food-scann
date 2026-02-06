# 🎨 FoodScan Pro - Ikony aplikacji

## 📱 Dostępne ikony

### 1. **icon.svg** - Główna ikona SVG
- Wektorowa ikona w najwyższej jakości
- Automatycznie skaluje się do dowolnego rozmiaru
- Używana jako główna ikona aplikacji
- **Pokazuje**: Czerwone jabłko z kodem kreskowym

### 2. **icon-maskable.svg** - Ikona adaptacyjna dla Androida
- Specjalna wersja z bezpieczną strefą (safe area)
- Przystosowana do Android Adaptive Icons
- Działa z różnymi kształtami (koło, kwadrat, squircle)
- Wszystkie elementy w bezpiecznej strefie (środkowe 80%)

## 🎨 Design ikony

### Elementy graficzne:
- **Tło**: Gradient fioletowy (zgodny z kolorami aplikacji)
- **Jabłko**: Czerwone z realistycznym cieniowaniem
- **Kod kreskowy**: Biały panel z czarnym kodem
- **Ikona skanera**: Mały badge w rogu (tylko w wersji podstawowej)

### Paleta kolorów:
- **Tło główne**: #667eea → #764ba2 (gradient)
- **Jabłko**: #ff6b6b → #ee5a6f (gradient)
- **Liść**: #4ade80
- **Kod kreskowy**: #1a1a1a na białym tle

## 📦 Pliki do wgrania na serwer

Wymagane pliki (wgraj wszystkie):
```
index.html           - Aplikacja główna
manifest.json        - Manifest PWA
sw.js               - Service Worker
icon.svg            - Ikona SVG (główna)
icon-maskable.svg   - Ikona adaptacyjna
```

## 🔧 Generowanie wersji PNG (opcjonalne)

Jeśli potrzebujesz wersji PNG, możesz:

### Opcja 1: Online (najłatwiejsza)
1. Wejdź na https://cloudconvert.com/svg-to-png
2. Wgraj `icon.svg`
3. Ustaw rozmiar 512x512
4. Pobierz jako `icon-512.png`
5. Powtórz dla 192x192 → `icon-192.png`
6. Powtórz dla `icon-maskable.svg` → `icon-maskable.png`

### Opcja 2: W przeglądarce (zaawansowana)
Otwórz plik SVG w przeglądarce, użyj narzędzi deweloperskich i zapisz jako PNG.

## 📱 Jak wygląda na różnych urządzeniach

### Android:
- **Okrągła ikona**: Wersja maskable automatycznie się dopasuje
- **Kwadratowa ikona**: Zachowa pełny design
- **Squircle**: Także będzie wyglądać dobrze

### iOS:
- Zaokrąglone rogi dodawane automatycznie przez system
- Ikona SVG będzie wyglądać ostro na wszystkich rozdzielczościach

## ✨ Szczegóły techniczne

- **Format**: SVG (skalowalny wektoro)
- **Rozmiar bazowy**: 512x512px
- **Zaokrąglenia**: 115px radius (główna), brak (maskable)
- **Kompatybilność**: Wszystkie nowoczesne przeglądarki
- **Rozmiar pliku**: ~3KB (bardzo lekki!)

## 🎯 Zalety tej ikony

✅ Profesjonalny wygląd
✅ Łatwo rozpoznawalna
✅ Dobrze widoczna na różnych tłach
✅ Spójna z kolorystyką aplikacji
✅ Działa na wszystkich rozmiarach
✅ Minimalny rozmiar pliku

---

Jeśli chcesz zmienić kolory lub elementy ikony, edytuj plik SVG w dowolnym edytorze tekstu!
