console.log("=== ЛАБОРАТОРНА РОБОТА №11 (Варіант 1) ===");

// Завдання 1: Іменована функція calculateSum(n)
function calculateSum(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}
console.log("Завдання 1 - calculateSum(5):", calculateSum(5)); // 15

// Завдання 2: Функціональний вираз multiply(a, b)
const multiply = function(a, b) {
    return a * b;
};
console.log("Завдання 2 - multiply(4, 6):", multiply(4, 6)); // 24

// Завдання 3: Стрілкова функція power(a, b)
const power = (a, b) => a ** b;
console.log("Завдання 3 - power(2, 5):", power(2, 5)); // 32

// Завдання 4: Рекурсивна функція harmonicSeries(n)
function harmonicSeries(n) {
    if (n <= 1) {
        return 1;
    }
    return 1 / n + harmonicSeries(n - 1);
}
console.log("Завдання 4 - harmonicSeries(4):", harmonicSeries(4).toFixed(4)); // 2.0833

// Завдання 5: Функція-замикання createMultiplier(multiplier)
function createMultiplier(multiplier) {
    return function(number) {
        return number * multiplier;
    };
}
const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log("Завдання 5 - double(5):", double(5)); // 10
console.log("Завдання 5 - triple(5):", triple(5)); // 15

// Завдання 6*: Функція processSet(set, callback)
function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}
const mySet = new Set([10, 20, 30, 40]);
console.log("Завдання 6* - processSet:");
processSet(mySet, (item) => {
    console.log(`Елемент Set: ${item}, подвоєний: ${item * 2}`);
});
```[cite: 37, 38]

#### Якщо у тебе **Варіант 2**:
```javascript
console.log("=== ЛАБОРАТОРНА РОБОТА №11 (Варіант 2) ===");

// Завдання 1: Іменована функція findMax(a, b)
function findMax(a, b) {
    return a > b ? a : b;
}
console.log("Завдання 1 - findMax(12, 8):", findMax(12, 8)); // 12

// Завдання 2: Функціональний вираз subtract(a, b)
const subtract = function(a, b) {
    return a - b;
};
console.log("Завдання 2 - subtract(15, 7):", subtract(15, 7)); // 8

// Завдання 3: Стрілкова функція sqrt(n)
const sqrt = (n) => Math.sqrt(n);
console.log("Завдання 3 - sqrt(25):", sqrt(25)); // 5

// Завдання 4: Рекурсивна функція geometricProgression(n, a, r)
function geometricProgression(n, a, r) {
    if (n <= 0) {
        return 0;
    }
    return a + geometricProgression(n - 1, a * r, r);
}
console.log("Завдання 4 - geometricProgression(4, 2, 3):", geometricProgression(4, 2, 3)); // 2 + 6 + 18 + 54 = 80

// Завдання 5: Функція-замикання createDivider(divisor)
function createDivider(divisor) {
    return function(number) {
        return number / divisor;
    };
}
const divideBy2 = createDivider(2);
const divideBy5 = createDivider(5);
console.log("Завдання 5 - divideBy2(20):", divideBy2(20)); // 10
console.log("Завдання 5 - divideBy5(20):", divideBy5(20)); // 4

// Завдання 6*: Функція processSet(set, callback)
function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}
const mySet = new Set(["яблуко", "банан", "вишня"]);
console.log("Завдання 6* - processSet:");
processSet(mySet, (item) => {
    console.log(`Фрукт із Set: ${item.toUpperCase()}`);
});
```[cite: 38, 39]

---

### Крок 4: Додай посилання в головний `ip_labs/index.html`
Відкрий `ip_labs/index.html` і додай у список `<ol>` рядок для 11-ї лаби:
```html
<li><a href="lab11/index.html">Лабораторна 11</a></li>