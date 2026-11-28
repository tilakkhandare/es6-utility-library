# ES6 Modular Utility Library

A clean, modular JavaScript utility library built using **ES6 syntax** and **ES Modules** (`import` / `export`).

## Project Structure

```text
es6-utility-library/
├── index.js
├── package.json
├── README.md
└── src/
    └── utils.js
```

## Included Utility Functions (`src/utils.js`)

1. **`toTitleCase(text)`**: Converts input text into clean Title Case.
2. **`formatCurrency(amount, currency, locale)`**: Formats numbers as localized currency strings (defaults to `INR` / `en-IN`).
3. **`clampNumber(value, min, max)`**: Restricts a number within `[min, max]` bounds.

## Running Locally

```bash
node index.js
```
