// Program to print odd numbers between 1 and 10
for (let i = 1; i <= 10; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

const person = {name: "John"};
const alias = person;
alias.name = "Alice";
const result = person.name;

console.log(result); // Output: "Alice"