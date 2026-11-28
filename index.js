import { toTitleCase, formatCurrency, clampNumber } from "./src/utils.js";

const sampleTitle = toTitleCase("modern javascript es6 and modules");
const samplePrice = formatCurrency(2499.5, "INR", "en-IN");
const clampedScore = clampNumber(115, 0, 100);

console.log("=== ES6 Modular Utility Library Demo ===");
console.log("Title Case:", sampleTitle);
console.log("Formatted Currency:", samplePrice);
console.log("Clamped Value (0-100):", clampedScore);
