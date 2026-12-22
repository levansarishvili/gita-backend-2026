"use strict";

// საშინაო დავალება - ლექცია 5

// 1. FizzBuzz (კლასიკური გასაუბრების ამოცანა)

// for ციკლით გაიარეთ რიცხვები 1-დან 30-მდე და დაბეჭდეთ:
// - თუ რიცხვი იყოფა 3-ზე: "Fizz"
// - თუ იყოფა 5-ზე: "Buzz"
// - თუ იყოფა ორივეზე: "FizzBuzz"
// - სხვა შემთხვევაში თვითონ რიცხვი

// ✅ Solution
for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz", i);
  } else if (i % 3 === 0) {
    console.log("Fizz", i);
  } else if (i % 5 === 0) {
    console.log("Buzz", i);
  } else {
    console.log(i);
  }
}

// 2. კალათის ჯამი

let prices = [12.5, 40, 7.99, 120, 15];

// for ციკლით იპოვეთ:
// - ყველა ფასის ჯამი
// - ყველაზე ძვირი ნივთი
// - ყველაზე იაფი ნივთი
// - საშუალო ფასი

// მერე თუ ჯამი 150-ზე მეტია, დაბეჭდეთ "10% ფასდაკლება გეკუთვნით" და ახალი ჯამი.

// ✅ Solution
let totalPrice = 0;
let maxPrice = prices[0];
let minPrice = prices[0];

for (let i = 0; i < prices.length; i++) {
  totalPrice += prices[i];

  if (maxPrice < prices[i]) {
    maxPrice = prices[i];
  }
  if (minPrice > prices[i]) {
    minPrice = prices[i];
  }
}
const averagePrice = totalPrice / prices.length;

console.log(
  "Total Price: ",
  totalPrice,
  "Max Price: ",
  maxPrice,
  "Min Price: ",
  minPrice,
  "Average Price: ",
  averagePrice,
);
if (totalPrice > 150) {
  console.log(
    `10% ფასდაკლება გეკუთვნით, გადასახდელი იქნება: ${totalPrice * 0.9}$`,
  );
}

// 3. პალინდრომი

// let word = "level";
// let word = "anna";
let word = "hello";

// ციკლით (არა reverse()-ით) შეამოწმეთ, არის თუ არა სიტყვა პალინდრომი
// (ერთნაირად იკითხება ორივე მხრიდან: level, anna).
// დაბეჭდეთ "პალინდრომია" ან "არ არის პალინდრომი".
// გამოსცადეთ: "level", "anna", "hello".

// ✅ Solution
let isPalindrome = true;

for (let i = 0; i < word.length; i++) {
  if (word[i] !== word[word.length - 1 - i]) {
    isPalindrome = false;
    break;
  }
}

console.log(isPalindrome ? "პალინდრომია" : "არ არის პალინდრომი");

// 4. ხმოვნების მთვლელი

let text = "JavaScript is awesome";
let vowels = "aeiou";

// for ციკლით და includes-ით დათვალეთ რამდენი ხმოვანია ტექსტში.
// (მინიშნება: დიდი და პატარა ასოები არ გაგიჭირდეთ, toLowerCase გამოიყენეთ.)

// ✅ Solution
let vowelsInText = 0;

for (let i = 0; i < text.length; i++) {
  if (vowels.includes(text[i].toLowerCase())) {
    vowelsInText++;
  }
}
console.log(vowelsInText);

// 5. გამოცდის შედეგები

let scores = [45, 78, 51, 90, 33, 67, 100, 50];

// ციკლით დაითვალეთ:
// - რამდენმა ჩააბარა (51 და მეტი)
// - რამდენმა ვერ ჩააბარა
// - საშუალო ქულა
// - ყველაზე მაღალი ქულა
// დაბეჭდეთ ყველაფერი ლამაზად: "ჩააბარა: 5, ვერ ჩააბარა: 3 ..."

// ✅ Solution
let passedQuantity = 0;
let highestScore = scores[0];
let totalScore = 0;

for (let i = 0; i < scores.length; i++) {
  if (scores[i] >= 51) {
    passedQuantity++;
  }

  if (highestScore < scores[i]) {
    highestScore = scores[i];
  }

  totalScore += scores[i];
}

const failedQuantity = scores.length - passedQuantity;
const averageScore = totalScore / scores.length;

console.log(
  `ჩააბარა: ${passedQuantity}, ვერ ჩააბარა: ${failedQuantity}, საშუალო ქულა: ${averageScore}, ყველაზე მაღალი ქულა: ${highestScore}`,
);

// 6. დუბლიკატების გაწმენდა

let guests = ["nika", "luka", "nika", "mariami", "luka", "giorgi", "nika"];

// Set-ით დატოვეთ მხოლოდ უნიკალური სტუმრები.
// დაბეჭდეთ უნიკალური სია და რამდენი დუბლიკატი იყო (სხვაობა length-ებს შორის).

// ✅ Solution
const uniqueGuests = new Set(guests);
console.log(...uniqueGuests, "დუბლიკატი: ", guests.length - uniqueGuests.size);

// 7. ორი სია, ერთი

let team1 = ["nika", "luka", "mariami"];
let team2 = ["luka", "giorgi", "nino"];

// spread (...) გამოიყენეთ და გააერთიანეთ ორივე გუნდი, მაგრამ ისე,
// რომ luka ორჯერ არ ჩანდეს. დაბეჭდეთ საბოლოო სია.

// ✅ Solution
console.log([...new Set([...team1, ...team2])]);

// 8. ლუწი და კენტი ჯამები

let nums = [3, 8, 15, 22, 7, 10, 41];

// ერთი ციკლით ცალ-ცალკე გამოთვალეთ ლუწი რიცხვების ჯამი და კენტი რიცხვების ჯამი.

// ✅ Solution
let sumOfEvens = 0;
let sumOfOdds = 0;

for (let i = 0; i < nums.length; i++) {
  if (nums[i] % 2 === 0) {
    sumOfEvens += nums[i];
  } else {
    sumOfOdds += nums[i];
  }
}

console.log(
  "ლუწი რიცხვების ჯამი: ",
  sumOfEvens,
  "კენტი რიცხვები ჯამი: ",
  sumOfOdds,
);

// 9. ბონუსი: გამოიცანი, მერე გაუშვი

for (let i = 0; i < 5; i++) {
  console.log(i);
}
// 0,1,2,3,4

for (let i = 10; i > 0; i -= 3) {
  console.log(i);
}
// 10,7,4,1

let arr = [1, 2, 3];
for (let i = 0; i <= arr.length; i++) {
  console.log(arr[i]);
}
// 1,2,3, undefined    length - 1 უნდა იყოს ბოლო ინდექსი

// ჯერ ფურცელზე დაწერეთ, რას დაბეჭდავს თითოეული ციკლი.
// მესამეში რა გაგიკვირდათ და რატომ?
