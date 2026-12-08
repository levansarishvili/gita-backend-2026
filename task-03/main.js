"use strict";

// 1. trim

let input = "     nika     ";

// დაბეჭდეთ input, მერე input.trim(), და ორივეს სიგრძე.
// რა განსხვავებაა სიგრძეებს შორის და რატომ?

// ✅️ Solution
console.log(input, `Length: ${input.length}`);
console.log(input.trim(), `Length: ${input.trim().length}`);
// მანამ სანამ trim() მეთოდს გამოვიყენებდით input ცვლადის სიგრძე იყო 14, რადგან სფეისებიც შედის სტრინგის სიგრძეში, მაგ: სტრინგი " " არ არის ცარიელი სტრინგი მასში ერთი სფეისი წერია.

// 2. ცარიელი ველის შემოწმება

let userInput = " ";

// trim-ის გამოყენებით შეამოწმეთ: თუ ველი ცარიელია (ან მხოლოდ ჰარებია),
// დაბეჭდეთ "ველი ცარიელია", თუ არა - `გამარჯობა, ${userInput.trim()}`.
// შეცვალეთ userInput სამი სხვადასხვა მნიშვნელობით (" ", "giorgi", " luka ")
// და ნახეთ, რომ სამივე შემთხვევაში სწორად მუშაობს.

// ✅️ Solution
if (!userInput.trim()) {
  console.log("ველი ცარიელია");
} else {
  console.log(`გამარჯობა, ${userInput.trim()}`);
}

// 3. split

let sentence = "I love JavaScript very much";

// split-ით გადააქციეთ მასივად და დაბეჭდეთ:

// - მთლიანი მასივი
// - სიტყვების რაოდენობა
// - პირველი სიტყვა
// - ბოლო სიტყვა

// ✅️ Solution
const words = sentence.split(" ");
console.log(words);
console.log(words.length);
console.log(words.at(0));
console.log(words.at(-1));

// 4. destructuring

let data = "nika bakradze 25 tbilisi";

// split და destructuring-ით ამოიღეთ firstName, lastName, age, city
// და template literal-ით დაბეჭდეთ: "nika bakradze, 25 წლის, ცხოვრობს tbilisi-ში"

// ✅️ Solution
const [firstName, lastName, age, city] = data.split(" ");
console.log(`${firstName} ${lastName}, ${age} წლის, ცხოვრობს ${city}-ში.`);

// 5. თარიღი, მეორე გზა

let date = "2026-12-08";

// ლექცია 2-ში slice-ით გავყავით. ახლა split("-") და destructuring-ით
// ამოიღეთ year, month, day და დაბეჭდეთ: "წელი: 2026, თვე: 12, დღე: 08"
// რომელი გზა გირჩევნიათ (slice თუ split) და რატომ?

// ✅️ Solution
const [year, month, day] = date.split("-");
console.log(`წელი: ${year}, თვე: ${month}, დღე: ${day}`);
// split მეთოდის გამოყენება ჯობია, რადგან მასივზე ბევრად მარტივად შეგვიძლია სხვადასხვა მანიპულაცია.

// 6. REST თეორია

// თითოეული მოქმედებისთვის დაწერეთ რომელ მეთოდს გამოვიყენებდით
// (GET, POST, PUT თუ DELETE) და ერთი წინადადებით რატომ:

// ა) საიტზე პროდუქტების სიის ჩატვირთვა
// ბ) ახალი მომხმარებლის რეგისტრაცია
// გ) id-ით მომხმარებლის სახელის შეცვლა
// დ) id-ით კომენტარის წაშლა
// ე) ჩემი პროფილის გვერდის გახსნა

// ✅️ Solution
// ა) სერვერიდან მონაცემების წამოსაღებად გვჭირდება GET მეთოდი.
// ბ) როდესაც გვინდა ბაზაში ახალი record-ის დამატება ამ დროს ვიყენებთ POST მეთოდს, body-ში გავატანდით ახალი იუზერის ინფორმაციას.
// გ) როდესაც გვინდა ბაზაში არსებული record-ის განახლება ვიყენებთ PUT/PATCH მეთოდს. ნაწილობრივი განახლების დროს ვიყენებთ PATCH მეთოდს, ხოლო PUT მეთოდი მთლიან record-ს თავიდან ქმნის.
// დ) კომენტარის წაშლის დროს გვჭირდება DELETE მეთოდი.
// ე) გამოვიყენებდი GET მეთოდს, რადგან უბრალოდ მომხმარებლის ინფორმაციის წამოღება მჭირდება.

// 7. request და response

// თქვენი სიტყვებით, ერთი-ორი წინადადებით ახსენით:

// - რა არის request და response
// - რა არის front და back, და რა კავშირი აქვთ ერთმანეთთან

// ✅️ Solution
// Request არის კლიენტის მიერ სერვერისთვის გაგზავნილი მოთხოვნა (მეთოდი, URL,
// headers და საჭიროების შემთხვევაში body), ხოლო Response არის სერვერის პასუხი
// (სტატუს კოდი, headers და body, მაგალითად JSON).

// Front არის აპლიკაციის კლიენტური მხარე: HTML სტრუქტურა, CSS სტილები და
// JavaScript ლოგიკა დინამიურობისთვის. ეს არის ის, რასაც მომხმარებელი ხედავს.

// Back არის სერვერული მხარე: ბიზნეს ლოგიკა, ბაზასთან მუშაობა, ავტენტიფიკაცია
// და ავტორიზაცია.

// Front და back ერთმანეთთან request-response მოდელით ურთიერთობენ: front აგზავნის
// request-ს (მაგ. პროდუქტების სიის წასაღებად), back ამუშავებს და response-ად
// უბრუნებს მონაცემებს, რომელსაც front გვერდზე არენდერებს.

// 8. ბონუსი: დაწერეთ request

// ლექციაზე ნახულის მსგავსად, დაწერეთ ტექსტად (კოდი არ სჭირდება),
// როგორი იქნებოდა request, რომლითაც ვამატებთ ახალ პროდუქტს:
// მეთოდი, და body (მაგ: name, price).

// ✅️ Solution
// ვაგზავნით POST რექვესთს და body-ში ვამატებთ ახალი პროდუქტის მონაცემებს {name: "galaxy-s26", price: 3500}
// კოდი ასეთი იქნებოდა:
// fetch("https://example.com/api/products", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json",
//   },
//   body: JSON.stringify({ name: "galaxy-s26", price: 3500 }),
// });
