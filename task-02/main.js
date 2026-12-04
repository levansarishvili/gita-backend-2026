"use strict";

// საშინაო დავალება - ლექცია 2

// 1. სახელის გასწორება

let name = "gIoRgI";

// ისე გააკეთეთ რომ დაიბეჭდოს "Giorgi" (პირველი ასო დიდი, დანარჩენი პატარა).
// გამოიყენეთ charAt, slice, toUpperCase, toLowerCase.

// Solution ✅️
const lowerCaseName = name.toLowerCase();
const formattedName = `${lowerCaseName.charAt(0).toUpperCase()}${lowerCaseName.slice(1)}`;

console.log(formattedName);

// 2. ინიციალები

let firstName = "nika";
let lastName = "bakradze";

// დაბეჭდეთ ინიციალები ასე: "N.B."
// ბოლოს template literal-ით (` ` და ${}) დაწერეთ.

// Solution ✅️
console.log(
  firstName.at(0).toUpperCase() + "." + lastName.at(0).toUpperCase() + ".",
);
console.log(
  `${firstName.at(0).toUpperCase()}.${lastName.at(0).toUpperCase()}.`,
);

// 3. თარიღის დაშლა

let date = "2026-12-03";

// // slice-ით ცალ-ცალკე ამოიღეთ წელი, თვე და დღე და დაბეჭდეთ:
// // "წელი: 2026, თვე: 12, დღე: 03"

// // Solution ✅️
const day = date.slice(date.length - 2);
const month = date.slice(5, 7);
const year = date.slice(0, 4);

// Better way will be
// const [year, month, day] = date.split("-");

console.log(`წელი: ${year}, თვე: ${month}, დღე: ${day}`);

// 4. პაროლის შემოწმება

let password = "abc123";

// // თუ პაროლი 8 სიმბოლოზე ნაკლებია დაბეჭდეთ "პაროლი მოკლეა",
// // თუ არა - "პაროლი კარგია".
// // შეცვალეთ პაროლი და ნახეთ რომ მეორე ვარიანტიც მუშაობს.

// // Solution ✅️
if (password.length < 8) {
  console.log("პაროლი მოკლეა");
} else {
  console.log("პაროლი კარგია");
}

// 5. ჯერ დააკომენტარეთ, რომელი დაბეჭდავს "კი"-ს და რომელი "არა"-ს

// Solution ✅️
// არა
if ("") {
  console.log("კი");
} else {
  console.log("არა");
}

// კი
if (" ") {
  console.log("კი");
} else {
  console.log("არა");
}

// კი
if ("0") {
  console.log("კი");
} else {
  console.log("არა");
}

// არა
if (0) {
  console.log("კი");
} else {
  console.log("არა");
}

// კი
if ("false") {
  console.log("კი");
} else {
  console.log("არა");
}

// მერე გაუშვით და შეამოწმეთ.

// 6. მომხმარებლის ბარათი

// შექმენით ობიექტი user, რომელსაც ექნება name, age, city.
// template literal-ით დაბეჭდეთ: "მე ვარ ..., ვარ ... წლის, ვცხოვრობ ...-ში"
// მერე if-ით შეამოწმეთ: თუ age 18 ან მეტია - "სრულწლოვანია", თუ არა - "არასრულწლოვანია".

// Solution ✅️
const user = { name: "ლევანი", age: 28, city: "თბილისი" };
console.log(
  `მე ვარ ${user.name}, ვარ ${user.age} წლის, ვცხოვრობ ${user.city}-ში.`,
);

if (user.age >= 18) {
  console.log("სრულწლოვანია");
} else {
  console.log("არასრულწლოვანია");
}

// 7. ბონუსი: ბარათის ნომრის დამალვა

let card = "1234567812345678";

// დაბეჭდეთ ასე: "**** **** **** 5678"
// (მხოლოდ ბოლო 4 ციფრი უნდა ჩანდეს)

// Solution ✅️

const visibleCount = 4;
const groupSize = 4;

const stars = "*".repeat(card.length - visibleCount);
const lastDigits = card.slice(-visibleCount);
const maskedCard = stars + lastDigits;

let result = "";

for (let i = 0; i < maskedCard.length; i += groupSize) {
  result += maskedCard.slice(i, i + groupSize) + " ";
}

console.log(result.trim());
