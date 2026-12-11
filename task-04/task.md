საშინაო დავალება - ლექცია 4

1. split და ინდექსები

let students = "nika luka mariami giorgi";

split-ით გადააქციეთ მასივად და დაბეჭდეთ:

- typeof მასივის
- პირველი სახელი
- ბოლო სახელი (length-ის გამოყენებით, ისე რომ სახელების რაოდენობის შეცვლაზე არ დამოკიდებული იყოს)
- მეორე სახელის პირველი ასო
- სახელების რაოდენობა

2. destructuring

let info = "nino beridze frontend kutaisi";

split და destructuring-ით ამოიღეთ name, surname, profession, city
და დაბეჭდეთ: "nino beridze, frontend, ცხოვრობს kutaisi-ში"

3. replace და replaceAll

let text = "I like cats. cats are cute. cats are funny.";

- replace-ით შეცვალეთ "cats" "dogs"-ით და დაბეჭდეთ
- replaceAll-ით შეცვალეთ ყველა "cats" "dogs"-ით და დაბეჭდეთ
- ერთი წინადადებით დაწერეთ კომენტარში, რა განსხვავებაა

let phone = "555-12-34-56";
replaceAll-ით ტირეები ჰარით ჩაანაცვლეთ: "555 12 34 56"

4. includes

let email = "nika@gmail.com";

includes-ით შეამოწმეთ, არის თუ არა ელფოსტაში "@".
თუ არის დაბეჭდეთ "ელფოსტა სწორია", თუ არა - "ელფოსტა არასწორია".
შეცვალეთ email "nikagmail.com"-ით და ნახეთ, რომ მეორე ვარიანტიც მუშაობს.

ჯერ ფურცელზე დაწერეთ, მერე გაუშვით:
console.log("Hello".includes("hello")); // ?
რატომ?

5. სამმაგი ოპერატორი (ternary)

let score = 55;

გამოიყენეთ ternary: თუ score >= 51, დაბეჭდეთ "ჩააბარა", თუ არა - "ვერ ჩააბარა".
მერე იგივე გააკეთეთ if/else-ით და შეადარეთ.

6. ტოკენის ამოღება

let response = "Bearer abc123xyz";

split-ით ამოიღეთ მხოლოდ ტოკენი (abc123xyz) და დაბეჭდეთ.
მერე პირიქით, template literal-ით ააწყვეთ ისევ "Bearer abc123xyz".

7. იწინასწარმეტყველე, მერე გაუშვი

let word = "hello";
word[0] = "J";
console.log(word); // ?

let arr = [1, 2, 3];
arr[0] = "a";
console.log(arr); // ?

let mixed = ["nika", 18, null, undefined, {}];
console.log(mixed.length); // ?
console.log(mixed[1]); // ?
console.log(mixed[10]); // ?
console.log(typeof mixed); // ?

კომენტარში ახსენით, რატომ შეიცვალა მასივი, მაგრამ სტრინგი არა.

8. push, pop, shift, unshift

let queue = ["nika", "luka"];

თანმიმდევრობით გააკეთეთ და ყოველი ნაბიჯის შემდეგ დაბეჭდეთ queue:

- push-ით ბოლოში დაამატეთ "mariami"
- unshift-ით თავში დაამატეთ "giorgi"
- pop-ით ბოლო ელემენტი ამოიღეთ და დაბეჭდეთ ის, რაც ამოიღეთ
- shift-ით პირველი ელემენტი ამოიღეთ და დაბეჭდეთ ის, რაც ამოიღეთ

ჯერ ფურცელზე დაწერეთ, როგორი იქნება queue ყოველი ნაბიჯის შემდეგ.

9. ბონუსი: ყველაფერი ერთად

let input = " nika bakradze ";

trim, split და destructuring-ით ამოიღეთ სახელი და გვარი.
მერე charAt/[0] და toUpperCase-ით დაბეჭდეთ ინიციალები: "N.B."
და სრული სახელი სწორი ფორმით: "Nika Bakradze"
(თითოეული სიტყვის პირველი ასო დიდი, დანარჩენი პატარა)
