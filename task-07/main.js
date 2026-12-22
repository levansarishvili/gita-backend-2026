"use strict";

// საშინაო დავალება - ლექცია 7

// 1. ობიექტის მეთოდი
// შექმენი ობიექტი rectangle, რომელსაც ექნება width და height.
// დაამატე ორი მეთოდი: getArea() (ფართობი) და getPerimeter() (პერიმეტრი).
// მეთოდებში გამოიყენე this და შედეგი დაბეჭდე.

// ✅ Solution
const rectangle = {
  width: 10,
  height: 5,
  getArea: function () {
    console.log(`ფართობი: ${this.width * this.height}`);
  },
  getPerimeter() {
    console.log(`პერიმეტრი: ${(this.width + this.height) * 2}`);
  },
};

rectangle.getArea();
rectangle.getPerimeter();

// 2. ობიექტების მასივი
const people = [
  { name: "Giorgi", age: 21 },
  { name: "Nika", age: 19 },
  { name: "Mariam", age: 25 },
  { name: "Lika", age: 30 },
];
// დაბეჭდე მხოლოდ სახელები (ორი გზით: forEach და map).
// დათვალე ყველას ასაკის ჯამი reduce-ით.

// ✅ Solution
people.forEach((el) => console.log(el.name));
console.log(people.map((el) => el.name));

// 3. filter + reduce
const products = [
  { title: "Mouse", price: 15 },
  { title: "Keyboard", price: 45 },
  { title: "USB Cable", price: 7 },
  { title: "Headphones", price: 29.9 },
  { title: "Webcam", price: 52 },
];
// გაფილტრე პროდუქტები, რომლებიც 20$-ზე ძვირია და დათვალე მათი ფასების ჯამი.

// ✅ Solution
const total = products
  .filter((el) => el.price > 20)
  .reduce((tot, curr) => tot + curr.price, 0);
console.log("Total: ", total);

// 4. ობიექტების დალაგება
const movies = [
  { title: "Inception", year: 2010 },
  { title: "Interstellar", year: 2014 },
  { title: "Memento", year: 2000 },
  { title: "Tenet", year: 2020 },
];
// დაალაგე year-ის მიხედვით ჯერ ზრდადობით, მერე კლებადობით.
// ორიგინალი მასივი არ უნდა შეიცვალოს ([...movies] გამოიყენე).
// დაბეჭდე ორიგინალიც, რომ დარწმუნდე.

// ✅ Solution
const asc = [...movies].sort((a, b) => a.year - b.year);
console.log("Sorted ascending: ", asc);
const desc = [...movies].sort((a, b) => b.year - a.year);
console.log("Sorted descending: ", desc);
console.log("Original Array: ", movies);

// 5. ყველაზე ძვირი
const laptops = [
  { model: "Dell XPS 13", price: 1800 },
  { model: "MacBook Pro 14", price: 2499 },
  { model: "Lenovo ThinkPad X1", price: 2100 },
  { model: "Asus Zephyrus G14", price: 1999 },
];
// იპოვე ყველაზე ძვირი ლეპტოპი და დაბეჭდე მისი model და price.
// სცადე ორი გზა: sort-ით და reduce-ით.

// ✅ Solution
const mostExpensive = [...laptops].sort((a, b) => b.price - a.price)[0];
console.log("Model: ", mostExpensive.model, "Price: ", mostExpensive.price);

const mostExpensive2 = laptops.reduce((max, curr) =>
  curr.price > max.price ? curr : max,
);
console.log("Model:", mostExpensive2.model, "Price:", mostExpensive2.price);

// 6. რა დაიბეჭდება?
// ჯერ ფურცელზე დაწერე, მერე გაუშვი.
const obj = { name: "giorgi", age: 44 };
obj.name = "luka";
console.log(obj.name); // luka

let word = "lika";
// word[0] = "n";
console.log(word); // lika
// პრიმიტიული ცვლადების მუტაცია არ შეგვიძლია, არაპრიმიტიულის კი. obj რეფერენსს ინახავს heap- ში არსებულ ობიექტზე, word კი თავად ცვლადის მნიშვნელობას
// კომენტარში ახსენი: რატომ შეიცვალა obj, ხოლო word არა?

// 7. გამოძახებების რიგი
// ჯერ ფურცელზე დაწერე, რა თანმიმდევრობით დაიბეჭდება, მერე გაუშვი.
function one() {
  console.log(1);
  two();
}
function two() {
  console.log(2);
  three();
}
function three() {
  console.log(3);
}
one();
console.log(4);
// one() მდე უბრალოდ ფუნქციების გამოცხადებაა, one ფუნქციის გამოძახება დალოგავს 1-ს და გაუშვებს მეორე ფუქნციას, ის დალოგავს 2-ს და გაუშვებს მესამე ფუქნციას, მესამე ფუნქცია კი თავის მხრივ დალოგავს 3-ს, ამის შემდეგ დაილოგება 4.

// 8. callback
// დაწერე ფუნქცია calculate(a, b, callback), რომელიც callback-ს გადასცემს a-სა და b-ს
// და შედეგს აბრუნებს.
// გადაეცი სამი სხვადასხვა callback: შეკრება, გამრავლება და მეტის პოვნა.
// მაგალითი: calculate(4, 5, (x, y) => x + y)

// ✅ Solution
const calculate = (a, b, callback) => {
  return callback(a, b);
};

console.log(
  "Sum: ",
  calculate(2, 3, (a, b) => a + b),
);
console.log(
  "Multiply: ",
  calculate(2, 6, (a, b) => a * b),
);
console.log(
  "Max: ",
  calculate(7, 3, (a, b) => Math.max(a, b)),
);

// 9. setTimeout
// ჯერ ფურცელზე დაწერე, რა თანმიმდევრობით დაიბეჭდება, მერე გაუშვი:
console.log("დაწყება"); // 1
setTimeout(() => {
  console.log("ტაიმერი ჩაირთო"); // 3
}, 2000);
console.log("დასასრული"); // 2
// კომენტარში ახსენი, რატომ არ დაიბეჭდა "ტაიმერი ჩაირთო" მეორე ადგილას.

// ✅ Solution
// ჯერ გაეშვება სინქრონული კოდი და შემდეგ ასინქრონული კოდი (მაკროთასქი setTimeout), ზოგადად event loop ესე მუშაობს:
// ამოწმებს call stack თუ ცარიელია მერე იწყებს ასინქრონული კოდის გაშვებას, ჯერ მიკროთასქები და შემდეგ მაკროთასქები

// 10. setInterval
// setInterval-ით დაბეჭდე 5-დან 1-მდე უკუთვლა (ყოველ წამში ერთი რიცხვი).
// როცა 1-ს მიაღწევს, დაბეჭდე "დასრულდა!" და გააჩერე ინტერვალი clearInterval-ით.

// ✅ Solution
let count = 5;
const intervalID = setInterval(() => {
  console.log(count);
  count--;

  if (count === 0) {
    console.log("დასრულდა");
    clearInterval(intervalID);
  }
}, 1000);

// 11. fetch
// გამოიყენე ეს მისამართი: https://jsonplaceholder.typicode.com/users
// დაწერე async ფუნქცია getUsers(), რომელიც:
// - გამოიძახებს fetch-ს და res.json()-ს (await-ით)
// - დაბეჭდავს ყველა მომხმარებლის name და email
// - დაბეჭდავს ყველას ქალაქს (user.address.city)

// ✅ Solution
const getUsers = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!res.ok) {
      throw new Error("Something went wrong while fetching users data!");
    }
    const data = await res.json();
    data.forEach((user) => {
      console.log(
        "Name: ",
        user.name,
        "Email: ",
        user.email,
        "City: ",
        user.address.city,
      );
    });
  } catch (error) {
    console.log(error);
  }
};
getUsers();

// 12. ბონუსი
// გამოიყენე: https://jsonplaceholder.typicode.com/todos
// დათვალე, რამდენი todo არის შესრულებული (completed: true) და რამდენი არა.
// დაბეჭდე ორივე რიცხვი ტექსტით, მაგ.: "შესრულებულია: 90, არ არის: 110"

// ✅ Solution
const getTodos = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");

    if (!res.ok) {
      throw new Error("Something went wrong while fetching todos data!");
    }
    const data = await res.json();

    const completedCount = data.filter(
      (todo) => todo.completed === true,
    ).length;
    const incompleteCount = data.length - completedCount;

    console.log(`შესრულებულია: ${completedCount}, არ არის: ${incompleteCount}`);
  } catch (error) {
    console.log(error);
  }
};
getTodos();
