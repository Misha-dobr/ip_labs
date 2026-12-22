console.log("=== Завдання 1: Hoisting ===");

console.log(a); // undefined (var піднімається та ініціалізується значенням undefined)
var a = 10;

try {
    console.log(b); // ReferenceError: Cannot access 'b' before initialization (TDZ - тимчасова мертва зона)
} catch (error) {
    console.log("Помилка для b:", error.name, "-", error.message);
}
let b = 20;

try {
    console.log(c); // ReferenceError: Cannot access 'c' before initialization (TDZ - тимчасова мертва зона)
} catch (error) {
    console.log("Помилка для c:", error.name, "-", error.message);
}
const c = 30;


console.log("\n=== Завдання 2: Область видимості (Scope) ===");

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }

    console.log(x); // 5 (var має функціональну область видимості, тому доступна після блоку if)

    try {
        console.log(y); // ReferenceError: y is not defined (let має блокову область видимості)
    } catch (error) {
        console.log("Помилка для y:", error.name, "-", error.message);
    }

    try {
        console.log(z); // ReferenceError: z is not defined (const має блокову область видимості)
    } catch (error) {
        console.log("Помилка для z:", error.name, "-", error.message);
    }
}
testScope();


console.log("\n=== Завдання 3: Приведення типів ===");

console.log(5 + "5");          // "55" (число 5 перетворюється на рядок і відбувається конкатенація)
console.log("5" - 2);          // 3 (рядок "5" перетворюється на число, виконується віднімання)
console.log(true + false);     // 1 (true -> 1, false -> 0; 1 + 0 = 1)
console.log(null + 1);         // 1 (null перетворюється на 0; 0 + 1 = 1)
console.log(undefined + 1);    // NaN (undefined не можна коректно привести до числа)
console.log(0 == false);       // true (нестроге порівняння з приведенням типів: false -> 0)
console.log(0 === false);      // false (строге порівняння без приведення: number !== boolean)


console.log("\n=== Завдання 4: const та Object.freeze() ===");

const person = {
    name: "John",
    age: 30
};

person.age = 31;          // Спрацює, бо const забороняє переприсвоєння змінної, але не зміну властивостей об'єкта
person.city = "New York"; // Спрацює, додається нова властивість
console.log("Змінений person:", person); // { name: "John", age: 31, city: "New York" }

try {
    person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable (не спрацює)
} catch (error) {
    console.log("Спроба переприсвоїти const person:", error.name, "-", error.message);
}

// Заморожуємо об'єкт, щоб зробити його незмінним
Object.freeze(person);
person.age = 40;          // Не зміниться (ігнорується в нестрогому режимі)
person.country = "USA";   // Не додасться
console.log("Після Object.freeze():", person); // { name: "John", age: 31, city: "New York" }


console.log("\n=== Завдання 5: Функція checkType ===");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));        // "number"
console.log(checkType("Hello"));   // "string"
console.log(checkType(null));      // "object" (відома особливість JS)
console.log(checkType(undefined)); // "undefined"
console.log(checkType(true));      // "boolean"
console.log(checkType({}));        // "object"