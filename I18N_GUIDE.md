# 🌍 Multilingual Support (i18n) Guide

## Overview

This car marketplace application supports **full multilingual functionality** across three languages:
- **Russian (ru)** - Русский
- **Uzbek (uz)** - O'zbek
- **English (en)** - English

The entire UI updates instantly when switching languages, with no page reload required.

---

## 📁 Where Translations Are Stored

All translations are centralized in a single file:

```
/src/app/contexts/LanguageContext.tsx
```

Inside this file, you'll find the `translations` object that contains all text organized by category:

```typescript
const translations: Translations = {
  // Navigation
  'nav.home': { ru: 'Главная', uz: 'Bosh sahifa', en: 'Home' },
  'nav.catalog': { ru: 'Каталог', uz: 'Katalog', en: 'Catalog' },
  
  // Car details
  'car.year': { ru: 'Год', uz: 'Yil', en: 'Year' },
  'car.price': { ru: 'Цена', uz: 'Narx', en: 'Price' },
  
  // ... and many more
};
```

---

## ✏️ How to Add or Edit Translations

### Adding a New Translation Key

1. Open `/src/app/contexts/LanguageContext.tsx`
2. Find the appropriate section in the `translations` object
3. Add your new key with translations for all three languages:

```typescript
'mySection.myKey': { 
  ru: 'Русский текст', 
  uz: 'O\'zbek matni', 
  en: 'English text' 
},
```

### Editing Existing Translations

1. Open `/src/app/contexts/LanguageContext.tsx`
2. Search for the translation key (e.g., `'nav.home'`)
3. Update the text for the language(s) you need:

```typescript
'nav.home': { 
  ru: 'Главная страница',  // Changed
  uz: 'Bosh sahifa', 
  en: 'Home Page'  // Changed
},
```

### Translation Categories

Translations are organized by prefix:

- **nav.*** - Navigation menu items
- **category.*** - Category navigation items
- **home.*** - Home page content

---

## 🌐 How to Add a New Language

To add support for a new language (e.g., Turkish - 'tr'):

### Step 1: Update the Language Type

In `/src/app/contexts/LanguageContext.tsx`, update the `Language` type:

```typescript
export type Language = 'ru' | 'uz' | 'en' | 'tr';  // Add 'tr'
```

### Step 2: Add Translations

Add the new language to every translation key:

```typescript
const translations: Translations = {
  'nav.home': { 
    ru: 'Главная', 
    uz: 'Bosh sahifa', 
    en: 'Home',
    tr: 'Ana Sayfa'  // Add Turkish translation
  },
  // ... do this for ALL keys
};
```

### Step 3: Update Browser Detection (Optional)

In the `getBrowserLanguage()` function, add detection for the new language:

```typescript
function getBrowserLanguage(): Language {
  const browserLang = navigator.language.toLowerCase();
  
  if (browserLang.startsWith('ru')) return 'ru';
  if (browserLang.startsWith('uz')) return 'uz';
  if (browserLang.startsWith('en')) return 'en';
  if (browserLang.startsWith('tr')) return 'tr';  // Add this
  
  return 'ru';  // Default language
}
```

### Step 4: Update Language Switcher

In `/src/app/components/Header.tsx`, add the new language to the switcher:

```typescript
const languages: { code: Language; label: string }[] = [
  { code: 'ru', label: 'RU' },
  { code: 'uz', label: 'UZ' },
  { code: 'en', label: 'EN' },
  { code: 'tr', label: 'TR' },  // Add this
];
```

---

## 🔧 How the Language Switcher Works

### Location

The language switcher is in the **Header component** (`/src/app/components/Header.tsx`).

### Desktop View
Three buttons (RU, UZ, EN) in the top-right corner of the navigation bar.

### Mobile View
Three buttons in the mobile menu that opens when you tap the hamburger menu.

### How It Works

```typescript
// Language buttons
{languages.map((lang) => (
  <button
    key={lang.code}
    onClick={() => setLanguage(lang.code)}
    className={...}
  >
    {lang.label}
  </button>
))}
```

When clicked:
1. Calls `setLanguage(lang.code)` from the LanguageContext
2. Updates the language state
3. Saves the selection to localStorage
4. All components using `t()` function automatically re-render with new translations

---

## ⚙️ Default Language Configuration

### Current Default

The default language is determined by:

1. **localStorage** - If user has previously selected a language
2. **Browser language** - Auto-detected from browser settings
3. **Fallback** - Russian (ru) if none of the above

### Changing the Default Language

To change the fallback default from Russian to another language:

In `/src/app/contexts/LanguageContext.tsx`, update the `getBrowserLanguage()` function:

```typescript
function getBrowserLanguage(): Language {
  const browserLang = navigator.language.toLowerCase();
  
  if (browserLang.startsWith('ru')) return 'ru';
  if (browserLang.startsWith('uz')) return 'uz';
  if (browserLang.startsWith('en')) return 'en';
  
  return 'en';  // Change this to your preferred default
}
```

---

## 💻 How to Use Translations in Code

### In Components

1. Import the hook:
```typescript
import { useLanguage } from '../contexts/LanguageContext';
```

2. Use the `t()` function:
```typescript
function MyComponent() {
  const { t } = useLanguage();
  
  return (
    <div>
      <h1>{t('nav.home')}</h1>
      <p>{t('home.hero.title')}</p>
    </div>
  );
}
```

### Dynamic Translations

For translating dynamic values (like car properties):

```typescript
// Car body type
<span>{t(`bodyType.${car.bodyType}`)}</span>  // sedan → Седан/Sedan/Sedan

// Fuel type
<span>{t(`fuelType.${car.fuelType}`)}</span>  // electric → Электро/Elektr/Electric

// Transmission
<span>{t(`transmission.${car.transmission}`)}</span>  // automatic → Автомат/Avtomat/Automatic
```

### Getting Current Language

```typescript
const { language } = useLanguage();
// Returns: 'ru' | 'uz' | 'en'
```

### Changing Language Programmatically

```typescript
const { setLanguage } = useLanguage();

setLanguage('uz');  // Switch to Uzbek
```

---

## ✅ What to Check After Download

After downloading the code, verify:

### 1. **Language Selection Persists**
- Switch language in the app
- Refresh the page
- The selected language should remain

### 2. **All Pages Are Translated**
Visit each page and check:
- ✓ Home page
- ✓ Catalog page
- ✓ Car detail page
- ✓ Favorites page
- ✓ Comparison page
- ✓ Profile page
- ✓ About Us page
- ✓ Contact page

### 3. **Dynamic Content Translates**
Check that these update when language changes:
- Car body types (Sedan, SUV, etc.)
- Fuel types (Gasoline, Electric, etc.)
- Transmission types (Manual, Automatic, etc.)
- Filter labels
- Sort options
- Form labels
- Error messages

### 4. **Mobile Experience**
- Open on mobile/narrow screen
- Open hamburger menu
- Language switcher should appear
- Test switching languages

### 5. **Browser Language Detection**
- Clear localStorage: `localStorage.clear()`
- Set browser language to Russian/Uzbek/English
- Reload the app
- App should auto-detect and use browser language

---

## 🐛 Troubleshooting

### Translation Not Showing

**Problem:** You see the translation key instead of text (e.g., "nav.home")

**Solution:** 
- Make sure the key exists in the `translations` object
- Check for typos in the key name
- Verify all three languages have values

### Language Not Persisting

**Problem:** Language resets to default after refresh

**Solution:**
- Check browser console for localStorage errors
- Verify localStorage is not disabled
- Check the `setLanguage` function saves to localStorage

### Some Text Not Translating

**Problem:** Some UI text remains in one language

**Solution:**
- Find the hardcoded text in the component
- Replace it with `t('appropriate.key')`
- Add the translation key to LanguageContext.tsx

---

## 📊 Translation Statistics

Current coverage:
- **Total translation keys:** 200+
- **Categories:** 15
- **Languages:** 3 (Russian, Uzbek, English)
- **Pages translated:** 8
- **Components translated:** All major components

---

## 🎯 Best Practices

### DO ✅
- Always use translation keys, never hardcode text
- Use descriptive key names: `'page.contact.title'` not `'ct'`
- Group related translations with prefixes
- Test all three languages when adding new content
- Keep translations concise and clear

### DON'T ❌
- Don't hardcode text directly in components
- Don't forget to add all three languages for a new key
- Don't use complex formatting in translation strings
- Don't mix languages in a single key

---

## 📞 Questions?

If you need to:
- Add more languages
- Update translations
- Fix translation issues
- Modify the language switcher UI

Refer to this guide or check:
- `/src/app/contexts/LanguageContext.tsx` - All translations
- `/src/app/components/Header.tsx` - Language switcher
- Any page component - Examples of `t()` usage

---

**🎉 Your multilingual car marketplace is ready to serve users in Russian, Uzbek, and English!**