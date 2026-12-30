"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fruits = ['apple', 'orange', 'banana', 'coconut'];
function printFruits(fruits) {
    fruits.forEach((fruit, index) => {
        console.log(index, fruit);
    });
}
function swapFruits(fruit1, fruit2) {
    const index1 = fruits.findIndex((fruit) => fruit === fruit1);
    if (index1 === -1) {
        console.log(`Failed to find ${fruit1}.`);
        return;
    }
    const index2 = fruits.findIndex((fruit) => fruit === fruit2);
    if (index2 === -1) {
        console.log(`Failed to find ${fruit2}.`);
        return;
    }
    if (fruits[index1] && fruits[index2])
        [fruits[index1], fruits[index2]] = [fruits[index2], fruits[index1]];
}
function main() {
    const readline = require('readline');
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    printFruits(fruits);
    rl.question('Enter fruit (1): ', (fruit1) => {
        rl.question('Enter fruit (2): ', (fruit2) => {
            swapFruits(fruit1, fruit2);
            printFruits(fruits);
            rl.close();
        });
    });
}
main();
//# sourceMappingURL=index.js.map