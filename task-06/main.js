"use strict";

// საშინაო დავალება - ლექცია 6

// 1. პირველი ფუნქცია

// დაწერეთ ფუნქცია greet(name), რომელიც დაბეჭდავს "გამარჯობა, nika!".
// გამოიძახეთ სამ სხვადასხვა სახელზე.
// მერე გახადეთ name-ის default მნიშვნელობა "სტუმარი" და გამოიძახეთ არგუმენტის გარეშე.

// ✅ Solution
function greet(name = "სტუმარი") {
  console.log(`გამარჯობა, ${name}!`);
}

greet("Nia");
greet("Levani");
greet("Goga");
greet();

// 2. return

// დაწერეთ ფუნქციები (return-ით):

// - add(a, b) აბრუნებს ჯამს
// - isAdult(age) აბრუნებს true ან false (18 და მეტი)
// - getFullName(first, last) აბრუნებს "Nika Bakradze"-ს (ორივე სიტყვის პირველი ასო დიდი)

// შედეგი console.log-ში დაბეჭდეთ.
// კითხვა კომენტარში: რა განსხვავებაა console.log-სა და return-ს შორის ფუნქციის შიგნით?

// ✅ Solution
function add(a, b) {
  return a + b;
}
console.log(add(2, 4));

function isAdult(age) {
  return age >= 18;
}
console.log(isAdult(22));

function getFullName(first, last) {
  const firstCapitalized = first[0].toUpperCase() + first.slice(1);
  const lastCapitalized = last[0].toUpperCase() + last.slice(1);

  return `${firstCapitalized} ${lastCapitalized}`;
}
console.log(getFullName("levani", "sarishvili"));
// თუ ფუნქცია აბრუნებს შედეგს შეგვიძლია ეს მნიშვნელობა ცვლადში შევინახოთ და შემდეგ გამოვიყენოთ, თუ ფუნქცია არაფერს აბრუნებს და უბრალოდ შედეგს ლოგავს მაშინ ესეთი ფუნქციის შედეგს ცვლადად ვერ შევინახავთ რადგან undefined იქნება.

// 3. arrow function

// გადაწერეთ დავალება 2-ის სამივე ფუნქცია arrow function-ად
// (const add = (a, b) => ...).

// ✅ Solution
const addWithArrow = (a, b) => {
  return a + b;
};

const isAdultWithArrow = (age) => {
  return age >= 18;
};

const getFullNameWithArrow = (first, last) => {
  const firstCapitalized = first[0].toUpperCase() + first.slice(1);
  const lastCapitalized = last[0].toUpperCase() + last.slice(1);

  return `${firstCapitalized} ${lastCapitalized}`;
};

// 4. filter

let nums = [3, -7, 12, 0, -1, 25, 8, -20];

// filter-ით მიიღეთ ცალ-ცალკე:

// - მხოლოდ დადებითები
// - მხოლოდ ლუწები
// - მხოლოდ ის რიცხვები, რომლებიც 5-ზე მეტია და 20-ზე ნაკლები (&&)

// ✅ Solution
console.log(nums.filter((num) => num > 0));
console.log(nums.filter((num) => num % 2 === 0));
console.log(nums.filter((num) => num > 5 && num < 20));

// 5. map

let prices = [10, 25, 40, 5];

// map-ით შექმენით ახალი მასივი:

// - ყველა ფასი გაორმაგებული
// - ყველა ფასი 10% ფასდაკლებით
//   საწყისი მასივი უცვლელი უნდა დარჩეს. დაბეჭდეთ ორივე და დარწმუნდით.

// ✅ Solution
const doubledPrices = prices.map((price) => price * 2);
const saledPrices = prices.map((price) => price * 0.9);

console.log(prices, doubledPrices, saledPrices);

// 6. filter + map ჯაჭვი

let students = ["nika", "luka", "mariami", "giorgi", "ana"];

// ერთი ჯაჭვით (chaining) დატოვეთ მხოლოდ ის სახელები, რომლებიც 4 სიმბოლოზე გრძელია,
// და გადააქციეთ ისინი დიდ ასოებად.
// მოსალოდნელია: ["MARIAMI", "GIORGI"]

// ✅ Solution
console.log(
  students
    .filter((student) => student.length > 4)
    .map((student) => student.toUpperCase()),
);

// 7. some და every

let ages = [22, 17, 30, 19];

// - some-ით შეამოწმეთ, არის თუ არა ვინმე არასრულწლოვანი
// - every-ით შეამოწმეთ, არიან თუ არა ყველა სრულწლოვანი
// - რატომ აბრუნებს every false-ს მაშინაც, თუ მხოლოდ ერთია არასრულწლოვანი?

// ✅ Solution
console.log(ages.some((age) => age < 18));
console.log(ages.every((age) => age >= 18));
// every true-ს დააბრუნებს მაშინ როდესაც მასივის ყველა ელემენტი დააკმაყოფილებს callback ფუნქციის შიგნით მიწოდებულ პირობას

// 8. reduce

let cart = [12, 40, 7, 100, 15];

// reduce-ით გამოთვალეთ:

// - ჯამი
// - ყველაზე დიდი რიცხვი (მინიშნება: reduce-ის ბოლოს, Math.max-ის გარეშე)

// ✅ Solution
const total = cart.reduce((tot, el) => (tot += el), 0);
console.log(total);

// 9. sort

let scores = [45, 100, 7, 33, 90, 5];

// - ჯერ sort() გამოიყენეთ არგუმენტის გარეშე და დაბეჭდეთ. რა გაგიკვირდათ და რატომ?
// - მერე (a, b) => a - b ზრდადობით
// - მერე (a, b) => b - a კლებადობით

// ✅ Solution
console.log(scores.sort()); // არ დაისორტა სწორად, sort() მეთოდი არგუმენტის გარეშე რიცხვებად არ ადარებს ელემენტებს სტრინგებად გარდაქმნის
console.log(scores.sort((a, b) => a - b));
console.log(scores.sort((a, b) => b - a));

// 10. == და ===

// ჯერ ფურცელზე დაწერეთ, მერე გაუშვით:

console.log(8 == "8"); // true
console.log(8 === "8"); // false
console.log(0 == false); // true
console.log(0 === false); // false
console.log("" == 0); // true
console.log(null === undefined); // false

// კომენტარში ახსენით, რატომ ურჩევთ === გამოყენებას.
//  === strict equality -ს გამოყენება ჯობია რადგან ბევრად უსაფრთხოა, არ ცდილობს ტიპები გაათანაბროს და ისე შეადაროს

// 11. ობიექტი

// შექმენით const ობიექტი book: title, author, year, pages.

// - დაბეჭდეთ ყველა თვისება ცალ-ცალკე წერტილით (book.title)
// - დაამატეთ ახალი თვისება isRead: false
// - შეცვალეთ pages
// - წაშალეთ year (delete)
// - დაბეჭდეთ საბოლოო ობიექტი

// კითხვა: რატომ შეგვიძლია const ობიექტის შეცვლა? (დაგეხმარებათ დავალება 5, ლექცია 1)

// ✅ Solution
const book = {
  title: "Dune",
  author: "Frank Herbert",
  year: 1965,
  pages: 412,
};
console.log(book.title);
console.log(book.author);
console.log(book.year);
console.log(book.pages);

book.isRead = false;
book.pages = 400;
delete book.year;
console.log(book);
// შეგვიძლია const ობიექტის შიგთავსი შევცვალოთ, წავშალოთ/დავამატოთ თვისება, რადგან ამ დროს ცვლადი მაინც იგივე ობიექტზე მიუთითებს. არ შეგვიძლია ამ ობიექტის reassignment

// 12. destructuring ობიექტზე

const user = { name: "luka", age: 22, city: "batumi" };

// ამოიღეთ name, age, city destructuring-ით და დაბეჭდეთ template literal-ით.
// მერე სცადეთ ამოიღოთ თვისება, რომელიც ობიექტში არ არის (მაგ. phone). რას დაბეჭდავს და რატომ?

// ✅ Solution
const { name, age, city } = user;
console.log(`სახელი: ${name}, ასაკი: ${age}, ქალაქი: ${city}`);
const { isAdmin } = user;
console.log(isAdmin); // undefined
// თუ ვცდილობთ მივწვდეთ ობიექტის თვისებას, რომელიც არ არსებობს შედეგად გვაქვს undefined

// 13. ბონუსი: ყველაფერი ერთად

let products = [
  { name: "laptop", price: 1500 },
  { name: "mouse", price: 30 },
  { name: "phone", price: 900 },
  { name: "cable", price: 10 },
];

// დაწერეთ ფუნქცია, რომელიც:

// - ამოიღებს მხოლოდ 100-ზე ძვირ პროდუქტებს (filter)
// - მათი სახელები დააბრუნებს მასივად (map)
// - და ფუნქციის გარეთ დაბეჭდავთ ამ პროდუქტების ფასების ჯამს (reduce)

// ✅ Solution
const getExpensiveProducts = (products = []) => {
  return products
    .filter((product) => product.price > 100)
    .map((product) => product.name);
};
const expensiveProducts = getExpensiveProducts(products);
console.log(expensiveProducts);

const totalPrice = products
  .filter((product) => product.price > 100)
  .reduce((tot, product) => tot + product.price, 0);
console.log(totalPrice);
