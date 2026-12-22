console.log("=== ЛАБОРАТОРНА РОБОТА №10 (Варіант 1) ===");

// Завдання 1: Ромб із цифр заданого розміру n
console.log("\n--- Завдання 1: Ромб із цифр ---");
let n1 = parseInt(prompt("Завдання 1: Введіть розмір ромба n (наприклад, 3):"));

if (!isNaN(n1) && n1 > 0) {
    // Верхня частина (включно з серединою)
    for (let i = 1; i <= n1; i++) {
        let row = " ".repeat(n1 - i);
        for (let j = 1; j <= i; j++) {
            row += j;
        }
        for (let j = i - 1; j >= 1; j--) {
            row += j;
        }
        console.log(row);
    }
    // Нижня частина
    for (let i = n1 - 1; i >= 1; i--) {
        let row = " ".repeat(n1 - i);
        for (let j = 1; j <= i; j++) {
            row += j;
        }
        for (let j = i - 1; j >= 1; j--) {
            row += j;
        }
        console.log(row);
    }
} else {
    console.log("Введено некоректне число для ромба.");
}

// Завдання 2: Числовий ряд S = 1 + 1/2 + 1/3 + ... + 1/n
console.log("\n--- Завдання 2: Сума ряду ---");
let n2 = parseInt(prompt("Завдання 2: Введіть число n для ряду (наприклад, 5):"));

if (!isNaN(n2) && n2 > 0) {
    let sum = 0;
    let seriesStr = "";

    for (let i = 1; i <= n2; i++) {
        sum += 1 / i;
        seriesStr += (i === 1 ? "1" : "1/" + i);
        if (i < n2) {
            seriesStr += " + ";
        }
    }
    console.log(`Ряд: S = ${seriesStr}`);
    console.log(`Сума ряду: ${sum.toFixed(4)}`);
} else {
    console.log("Введено некоректне число для ряду.");
}

// Завдання 3: Гра "Вгадай число від 1 до 20"
console.log("\n--- Завдання 3: Гра 'Вгадай число' ---");
let secretNumber = Math.floor(Math.random() * 20) + 1;
let guess;
let attempts = 0;

do {
    let input = prompt("Завдання 3: Вгадайте число від 1 до 20 (або натисніть Скасувати для виходу):");
    if (input === null) {
        console.log("Гру скасовано користувачем.");
        break;
    }
    guess = parseInt(input);
    attempts++;

    if (isNaN(guess)) {
        alert("Будь ласка, введіть коректне число!");
    } else if (guess < secretNumber) {
        alert("Більше!");
    } else if (guess > secretNumber) {
        alert("Менше!");
    } else {
        alert(`Вітаємо! Ви вгадали число ${secretNumber} за ${attempts} спроб(и).`);
        console.log(`Число ${secretNumber} вгадано за ${attempts} спроб(и).`);
    }
} while (guess !== secretNumber);