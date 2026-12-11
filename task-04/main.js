"use strict";

// საშინაო დავალება - ლექცია 4

// 1. split და ინდექსები

let students = "nika luka mariami giorgi";

// split-ით გადააქციეთ მასივად და დაბეჭდეთ:

// - typeof მასივის
// - პირველი სახელი
// - ბოლო სახელი (length-ის გამოყენებით, ისე რომ სახელების რაოდენობის შეცვლაზე არ დამოკიდებული იყოს)
// - მეორე სახელის პირველი ასო
// - სახელების რაოდენობა

// ✅️ Solution
const studentsArray = students.split(" ");
console.log(studentsArray);
console.log(typeof studentsArray);
console.log(studentsArray[0]);
console.log(studentsArray[studentsArray.length - 1]);
console.log(studentsArray[1][0]);
console.log(studentsArray.length);

// 2. destructuring

let info = "nino beridze frontend kutaisi";

// split და destructuring-ით ამოიღეთ name, surname, profession, city
// და დაბეჭდეთ: "nino beridze, frontend, ცხოვრობს kutaisi-ში"

// ✅️ Solution
const [name, surname, profession, city] = info.split(" ");
console.log(`${name} ${surname}, ${profession}, ცხოვრობს ${city}-ში.`);

// 3. replace და replaceAll

let text = "I like cats. cats are cute. cats are funny.";

// - replace-ით შეცვალეთ "cats" "dogs"-ით და დაბეჭდეთ
// - replaceAll-ით შეცვალეთ ყველა "cats" "dogs"-ით და დაბეჭდეთ
// - ერთი წინადადებით დაწერეთ კომენტარში, რა განსხვავებაა

let phone = "555-12-34-56";
// replaceAll-ით ტირეები ჰარით ჩაანაცვლეთ: "555 12 34 56"

// ✅️ Solution
console.log(text.replace("cats", "dogs"));
console.log(text.replaceAll("cats", "dogs"));
console.log(phone.replaceAll("-", " "));
// replace ანაცვლებს პირველივე cats-ს. replaceAll ყველას.

// 4. includes

let email = "nika@gmail.com";

// includes-ით შეამოწმეთ, არის თუ არა ელფოსტაში "@".
// თუ არის დაბეჭდეთ "ელფოსტა სწორია", თუ არა - "ელფოსტა არასწორია".
// შეცვალეთ email "nikagmail.com"-ით და ნახეთ, რომ მეორე ვარიანტიც მუშაობს.

// ჯერ ფურცელზე დაწერეთ, მერე გაუშვით:
console.log("Hello".includes("hello")); // false
// რატომ?
// includes მეთოდი case sensitive არის და ამიტომ ლოგავს false-ს

// ✅️ Solution
if (email.includes("@")) {
  console.log("ელფოსტა სწორია");
} else {
  console.log("ელფოსტა არასწორია");
}

// 5. სამმაგი ოპერატორი (ternary)

let score = 55;

// გამოიყენეთ ternary: თუ score >= 51, დაბეჭდეთ "ჩააბარა", თუ არა - "ვერ ჩააბარა".
// მერე იგივე გააკეთეთ if/else-ით და შეადარეთ.

// ✅️ Solution
console.log(score >= 51 ? "ჩააბარა" : "ვერ ჩააბარა");
if (score >= 51) {
  console.log("ჩააბარა");
} else {
  console.log("ვერ ჩააბარა");
}

// 6. ტოკენის ამოღება

let response = "Bearer abc123xyz";

// split-ით ამოიღეთ მხოლოდ ტოკენი (abc123xyz) და დაბეჭდეთ.
// მერე პირიქით, template literal-ით ააწყვეთ ისევ "Bearer abc123xyz".

// ✅️ Solution
const token = response.split(" ")[1];
console.log(token);
console.log(`Bearer ${token}`);

// 7. იწინასწარმეტყველე, მერე გაუშვი

let word = "hello";
// word[0] = "J";
console.log(word); // hello

let arr = [1, 2, 3];
arr[0] = "a";
console.log(arr); // ['a', 2, 3]

let mixed = ["nika", 18, null, undefined, {}];
console.log(mixed.length); // 5
console.log(mixed[1]); // 18
console.log(mixed[10]); // undefined
console.log(typeof mixed); // object

// კომენტარში ახსენით, რატომ შეიცვალა მასივი, მაგრამ სტრინგი არა.
// მასივი არაპრიმიტიული ცვლადია და მისი მუტაცია შეგვიძლია, სტრინგი პრიმიტიული ცვლადია და მუტაციას არ ექვემდებარება value ტიპის ცვლადია და არ გვაქვს წვდომა მეხსიერებაში მის მისამართზე.

// 8. push, pop, shift, unshift

let queue = ["nika", "luka"];

// თანმიმდევრობით გააკეთეთ და ყოველი ნაბიჯის შემდეგ დაბეჭდეთ queue:

// - push-ით ბოლოში დაამატეთ "mariami"
// - unshift-ით თავში დაამატეთ "giorgi"
// - pop-ით ბოლო ელემენტი ამოიღეთ და დაბეჭდეთ ის, რაც ამოიღეთ
// - shift-ით პირველი ელემენტი ამოიღეთ და დაბეჭდეთ ის, რაც ამოიღეთ

// ჯერ ფურცელზე დაწერეთ, როგორი იქნება queue ყოველი ნაბიჯის შემდეგ.

// ✅️ Solution
queue.push("mariami");
console.log(queue);
queue.unshift("giorgi");
console.log(queue);
console.log(queue.pop());
console.log(queue);
console.log(queue.shift());
console.log(queue);

// 9. ბონუსი: ყველაფერი ერთად

let input = " nika bakradze ";

// trim, split და destructuring-ით ამოიღეთ სახელი და გვარი.
// მერე charAt/[0] და toUpperCase-ით დაბეჭდეთ ინიციალები: "N.B."
// და სრული სახელი სწორი ფორმით: "Nika Bakradze"
// (თითოეული სიტყვის პირველი ასო დიდი, დანარჩენი პატარა)

// ✅️ Solution
const [firstName, lastName] = input.trim().split(" ");
console.log(`${firstName.at(0).toUpperCase()}.${lastName.at(0).toUpperCase()}`);

const firstNameUpper = `${firstName.at(0).toUpperCase()}${firstName.slice(1)}`;
const lastNameUpper = `${lastName.at(0).toUpperCase()}${lastName.slice(1)}`;
console.log(`${firstNameUpper} ${lastNameUpper}`);
