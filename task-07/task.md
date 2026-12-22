// საშინაო დავალება - ლექცია 7

// 1. ობიექტის მეთოდი
// შექმენი ობიექტი rectangle, რომელსაც ექნება width და height.
// დაამატე ორი მეთოდი: getArea() (ფართობი) და getPerimeter() (პერიმეტრი).
// მეთოდებში გამოიყენე this და შედეგი დაბეჭდე.

// 2. ობიექტების მასივი
// const people = [
// { name: "Giorgi", age: 21 },
// { name: "Nika", age: 19 },
// { name: "Mariam", age: 25 },
// { name: "Lika", age: 30 },
// ];
// დაბეჭდე მხოლოდ სახელები (ორი გზით: forEach და map).
// დათვალე ყველას ასაკის ჯამი reduce-ით.

// 3. filter + reduce
// const products = [
// { title: "Mouse", price: 15 },
// { title: "Keyboard", price: 45 },
// { title: "USB Cable", price: 7 },
// { title: "Headphones", price: 29.9 },
// { title: "Webcam", price: 52 },
// ];
// გაფილტრე პროდუქტები, რომლებიც 20$-ზე ძვირია და დათვალე მათი ფასების ჯამი.

// 4. ობიექტების დალაგება
// const movies = [
// { title: "Inception", year: 2010 },
// { title: "Interstellar", year: 2014 },
// { title: "Memento", year: 2000 },
// { title: "Tenet", year: 2020 },
// ];
// დაალაგე year-ის მიხედვით ჯერ ზრდადობით, მერე კლებადობით.
// ორიგინალი მასივი არ უნდა შეიცვალოს ([...movies] გამოიყენე).
// დაბეჭდე ორიგინალიც, რომ დარწმუნდე.

// 5. ყველაზე ძვირი
// const laptops = [
// { model: "Dell XPS 13", price: 1800 },
// { model: "MacBook Pro 14", price: 2499 },
// { model: "Lenovo ThinkPad X1", price: 2100 },
// { model: "Asus Zephyrus G14", price: 1999 },
// ];
// იპოვე ყველაზე ძვირი ლეპტოპი და დაბეჭდე მისი model და price.
// სცადე ორი გზა: sort-ით და reduce-ით.

// 6. რა დაიბეჭდება?
// ჯერ ფურცელზე დაწერე, მერე გაუშვი.
// const obj = { name: "giorgi", age: 44 };
// obj.name = "luka";
// console.log(obj.name);
//
// let word = "lika";
// word[0] = "n";
// console.log(word);
//
// კომენტარში ახსენი: რატომ შეიცვალა obj, ხოლო word არა?

// 7. გამოძახებების რიგი
// ჯერ ფურცელზე დაწერე, რა თანმიმდევრობით დაიბეჭდება, მერე გაუშვი.
// function one() {
// console.log(1);
// two();
// }
// function two() {
// console.log(2);
// three();
// }
// function three() {
// console.log(3);
// }
// one();
// console.log(4);

// 8. callback
// დაწერე ფუნქცია calculate(a, b, callback), რომელიც callback-ს გადასცემს a-სა და b-ს
// და შედეგს აბრუნებს.
// გადაეცი სამი სხვადასხვა callback: შეკრება, გამრავლება და მეტის პოვნა.
// მაგალითი: calculate(4, 5, (x, y) => x + y)

// 9. setTimeout
// ჯერ ფურცელზე დაწერე, რა თანმიმდევრობით დაიბეჭდება, მერე გაუშვი:
// console.log("დაწყება");
// setTimeout(() => {
// console.log("ტაიმერი ჩაირთო");
// }, 2000);
// console.log("დასასრული");
// კომენტარში ახსენი, რატომ არ დაიბეჭდა "ტაიმერი ჩაირთო" მეორე ადგილას.

// 10. setInterval
// setInterval-ით დაბეჭდე 5-დან 1-მდე უკუთვლა (ყოველ წამში ერთი რიცხვი).
// როცა 1-ს მიაღწევს, დაბეჭდე "დასრულდა!" და გააჩერე ინტერვალი clearInterval-ით.

// 11. fetch
// გამოიყენე ეს მისამართი: https://jsonplaceholder.typicode.com/users
// დაწერე async ფუნქცია getUsers(), რომელიც:
// - გამოიძახებს fetch-ს და res.json()-ს (await-ით)
// - დაბეჭდავს ყველა მომხმარებლის name და email
// - დაბეჭდავს ყველას ქალაქს (user.address.city)

// 12. ბონუსი
// გამოიყენე: https://jsonplaceholder.typicode.com/todos
// დათვალე, რამდენი todo არის შესრულებული (completed: true) და რამდენი არა.
// დაბეჭდე ორივე რიცხვი ტექსტით, მაგ.: "შესრულებულია: 90, არ არის: 110"
