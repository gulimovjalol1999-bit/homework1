//1-masala
// const p1 = new Promise((resolve, reject) => {
//   setTimeout(() => reject("p1 xato"), 1000);
// });

// const p2 = new Promise((resolve) => {
//   setTimeout(() => resolve("p2 bajarildi"), 2000);
// });

// const p3 = new Promise((resolve) => {
//   setTimeout(() => resolve("p3 bajarildi"), 500);
// });

// Promise.any([p1, p2, p3])
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

//2-masala
// class Animal {
//     constructor(name) {
//         this.name = name
//     }
//     makeSound() {
//         return this.name
//     }
// }

// class Dog extends Animal {
//     makeSound() {
//         return "VOV VOV"
//     }
// }

// class Cat extends Animal {
//     makeSound() {
//         return "MEOW"
//     }
// }
// class Cow extends Animal {
//     makeSound() {
//         return "MOOW"
//     }
// }

// const dog = new Dog("Rexs")
// const cat = new Cat("Murka")
// const cow = new Cow("Caramel")

// console.log(dog.name, dog.makeSound());
// console.log(cat.name, cat.makeSound());
// console.log(cow.name, cow.makeSound());

//3-masala
// class Utility {
//   static isEven(number) {
//     return number % 2 === 0;
//   }

//   static max(a, b) {
//     return a > b ? a : b;
//   }

//   static reverseString(str) {
//     return str.split("").reverse().join("");
//   }
// }

// console.log(Utility.isEven(10));
// console.log(Utility.max(12, 23));
// console.log(Utility.reverseString("Macbook pro"));

//4-masala
// class BankAccount {
//   #balance;

//   constructor(initialBalance) {
//     this.#balance = initialBalance;
//   }

//   setBalance(amount) {
//     if (amount < 0) {
//       return "Manfiy son bolishi mumkin emas";
//     }
//     this.#balance = amount;
//   }

//   getBalance() {
//     return this.#balance;
//   }
// }

// const account = new BankAccount(1000)
// account.setBalance(2000)
// console.log(account.getBalance());