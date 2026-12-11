"use strict";
// საშინაო დავალება(შეგიძლიათ ხელოვნური ინტელექტი გამოიყენოთ)(ეცადეთ აახსნევინოთ რა რატომ მუშაობს)

// 1. ტვიტის მთვლელი

const tweet = "დღეს პირველად დავწერე JavaScript კოდი!";
const maxLength = 280;

// დაბეჭდეთ კონსოლში რამდენი სიმბოლოა ტვიტში და რამდენი რჩება 280-მდე.

console.log(tweet.length);
console.log(maxLength - tweet.length);
console.log();

// 2. საინფორმაციო ბარათი

// შექმენით ცვლადები firstName, lastName, city, age.
// თქვენით გადაწყვიტეთ რომელი იქნება const და რომელი let, და კომენტარში დაწერეთ რატომ.
// მერე + ით ააწყვეთ წინადადება, მაგ: "მე ვარ ნინო ბერიძე, ვცხოვრობ თბილისში, 22 წლის ვარ"
// დაბეჭდეთ წინადადებაც და მისი სიგრძეც.

// firstName და lastName const ტიპის ცვლადები არიან, რადგან ნაკლებ სავარაუდოა რომ მათი მნიშვნელობა შეიცვალოს
const firstName = "ლევანი";
const lastName = "სარიშვილი";

// city და age let ტიპის ცვლადები არიან, რადგან მათი მნიშვნელობა შეიძლება მომავალში შეიცვალოს
let city = "თბილისი";
let age = 28;

const sentence =
  "მე ვარ " +
  firstName +
  " " +
  lastName +
  ", " +
  age +
  " წლის, " +
  city +
  "დან.";

const sentence2 = `მე ვარ ${firstName} ${lastName}, ${age} წლის, ${city}დან.`;
console.log(sentence, sentence.length);
console.log(sentence2, sentence2.length);

// 3. ჯერ ფურცელზე დაწერეთ რას დაბეჭდავს, მერე გაუშვით და შეამოწმეთ

console.log("".length); // 0
console.log(" ".length); // 1
console.log("hello".length); // 5
console.log("😂".length); // 2 => ამის ახსნა საინტერესო იქნებოდა
console.log(typeof "5"); // string
console.log(typeof 5); // number
console.log("5" + 5); // "55"

// რამე თუ გაგიკვირდათ ჩაინიშნეთ, შემდეგ ლექციაზე ვილაპარაკებთ.

// 4. იპოვეთ შეცდომები

// name არის მუდმივა (constant) ტიპის ცვლადი, ამიტომ მისი შეცვლა არ შეგვიძლია
const name = "Nino";
name = "Giorgi"; // TypeError, დაერორდება რადგან ვცდილობთ constant ცვლადის შეცვლას, გვაქვს LHS ძებნა

let score = 10;
let total = score + bonus; // ReferenceError, bonus ცვლადი არ არის შექმნილი, bonus variable is not defined, გვაქვს RSH ძებნა score და bonus ცვლადების შემთხვევაში

console.log(greeting); // ReferenceError, greeting variable is not defined, გვაქვს RSH ძებნა

// თითოეულზე დაწერეთ რა ერორი ამოვარდება და რატომ. სად არის LHS და სად RHS ძებნა?

// 5. ბონუსი დავალება

let a = "hello";
let b = a;
b = "bye";
console.log(a); // დაიბეჭდება 'hello', რადგან a ცვლადი ინახავს პრიმიტიული (value type) ტიპის მნიშვნელობას. a და b დამოუკიდებელი ცვლადები არიან, მიუხედავად იმისა, რომ a ცვლადის მნიშვნელობა დავაკოპირეთ და შევინახეთ b ცვლადში.

let obj1 = { text: "hello" };
let obj2 = obj1;
obj2.text = "bye";
console.log(obj1.text); // დაიბეჭდება 'bye', რადგან ობიექტი არის არაპრიმიტიული (reference type) ტიპის ცვლადი, მას შემდეგ რაც obj2-ს მივანიჭეთ obj1-ის მნიშვნელობა, ამი შემდეგ ორივე ცვლადი ინახავს რეფერენსს ერთიდაიგივე ობიექტთან, რომელიც თავიდან შევქმენით და კომპიუტერის მეხსიერებაში ინახება.

// რას დაბეჭდავს ორივე და რატომ არის განსხვავება?
