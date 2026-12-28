"use strict";

// საშინაო დავალება - ლექცია 8

// 1. დაწერე ფუნქცია, რომელიც არგუმენტად მიიღებს წამებს (sec) და უკუღმა დათვლის 1-მდე
// (ყოველ წამს ერთი რიცხვი, setInterval-ით). როცა დასრულდება, დაბეჭდე "დრო ამოიწურა".

// ✅ Solution
// function timer(sec) {
//   const intervalID = setInterval(() => {
//     if (sec === 0) {
//       clearInterval(intervalID);
//       console.log("დრო ამოიწურა");
//     } else {
//       console.log(sec);
//       sec--;
//     }
//   }, 1000);
// }

// timer(5);

// 2. დაწერე ფუნქცია, რომელსაც გადასცემ რიცხვს 1-დან 5-მდე. ყოველ წამს დაბეჭდე
// შემთხვევითი რიცხვი 1-დან 5-მდე. როცა შემთხვევითი რიცხვი გადაცემულს დაემთხვევა,
// გააჩერე ინტერვალი და დაბეჭდე "დაემთხვა!"

// ✅ Solution
// const waitForMatch = (num) => {
//   const intervalID = setInterval(() => {
//     const random = Math.floor(Math.random() * 5) + 1;
//     console.log(random);

//     if (random === num) {
//       clearInterval(intervalID);
//       console.log("დაემთხვა!");
//     }
//   }, 1000);
// };

// // waitForMatch(1);
// waitForMatch(2);

// 3. დაწერე ფუნქცია, რომელიც მიიღებს n-ს და callback-ს.
// თუ n > 50, გაუშვი callback, რომელიც დაბეჭდავს "n მეტია 50-ზე".
// სხვა შემთხვევაში დაბეჭდე "n ნაკლებია".
// გამოიძახე ორჯერ: 80-ზე და 20-ზე.

// ✅ Solution
// const checkNumber = (n, callback) => {
//   if (n > 50) {
//     callback();
//   } else {
//     console.log("n ნაკლებია");
//   }
// };

// const printGreater = () => console.log("n მეტია 50-ზე");

// checkNumber(80, printGreater);
// checkNumber(20, printGreater);

// 4. დაწერე ფუნქცია, რომელიც პარამეტრად მიიღებს API-ს და დააბრუნებს პირველ 3 user-ს.
// https://jsonplaceholder.typicode.com/users
// დაწერე ორივენაირად: .then / .catch და async / await.

// ✅ Solution
// const API = "https://jsonplaceholder.typicode.com/users";
// // 1) async / await
// const getUsersAsync = async (api) => {
//   try {
//     const res = await fetch(api);

//     if (!res.ok) {
//       throw new Error("Error occured while fetching users data!");
//     }

//     const data = await res.json();
//     return data.slice(0, 3);
//   } catch (err) {
//     console.error(err);
//     return [];
//   }
// };

// // 2) .then / .catc
// const getUsersThen = (api) => {
//   return fetch(api)
//     .then((res) => {
//       if (!res.ok) {
//         throw new Error(`HTTP error: ${res.status}`);
//       }
//       return res.json();
//     })
//     .then((data) => data.slice(0, 3))
//     .catch((err) => {
//       console.error(err);
//       return [];
//     });
// };

// getUsersAsync(API).then((users) => console.log("With Async/Await: ", users));
// getUsersThen(API).then((users) => console.log("With then/catch: ", users));

// 5.
// let people = [
//   { name: "Giorgi", age: 25 },
//   { name: "Nika", age: 15 },
//   { name: "Mariam", age: 30 },
//   { name: "Luka", age: 17 },
// ];
// reduce-ით დაალაგე ორ ჯგუფად: ვისი ასაკიც 18 და მეტია და ვისიც ნაკლებია.
// შედეგი: { adults: [...], minors: [...] }

// ✅ Solution
// const grouped = people.reduce(
//   (acc, curr) => {
//     if (curr.age >= 18) {
//       acc.adults.push(curr);
//     } else {
//       acc.minors.push(curr);
//     }
//     return acc;
//   },
//   {
//     adults: [],
//     minors: [],
//   },
// );
// console.log(grouped);

// 6. შექმენი ორი Promise: ერთი 1 წამში resolve-ს აკეთებს ტექსტით "მზადაა",
// მეორე reject-ს ტექსტით "შეცდომა".
// async ფუნქციაში await-ით გამოიძახე ორივე და try/catch-ით დაამუშავე.

// ✅ Solution
// const promise1 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("მზადაა");
//   }, 1000);
// });
// const promise2 = new Promise((_, reject) => {
//   setTimeout(() => {
//     reject("შეცდომა");
//   }, 1000);
// });

// const run = async () => {
//   try {
//     const result1 = await promise1;
//     console.log(result1);

//     const result2 = await promise2;
//     console.log(result2);
//   } catch (error) {
//     console.error(error);
//   }
// };

// run();

// 7. შექმენი 4 Promise: ორი resolve-ით და ორი reject-ით.
// Promise.allSettled-ით ამოიღე და დაბეჭდე მხოლოდ rejected-ები.

// ✅ Solution
// const promise1 = new Promise((resolve) => {
//   resolve("Promise 1 resolved");
// });
// const promise2 = new Promise((resolve) => {
//   resolve("Promise 2 resolved");
// });
// const promise3 = new Promise((_, reject) => {
//   reject("Promise 3 rejected");
// });
// const promise4 = new Promise((_, reject) => {
//   reject("Promise 4 rejected");
// });

// const promises = [promise1, promise2, promise3, promise4];

// Promise.allSettled(promises).then((results) =>
//   results
//     .filter((result) => result.status === "rejected")
//     .forEach((result) => console.log(result.reason)),
// );

// 8. დაწერე ორი async ფუნქცია: ერთი წამოიღებს პირველ user-ს
// (https://jsonplaceholder.typicode.com/users), მეორე კი პირველ post-ს
// (https://jsonplaceholder.typicode.com/posts).
// Promise.all-ით გამოიძახე ორივე ერთად და დაბეჭდე შედეგი.

// ✅ Solution
// const getFirstUser = async () => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/users");

//   if (!res.ok) {
//     throw new Error(`HTTP error: ${res.status}`);
//   }

//   const data = await res.json();
//   return data[0];
// };

// const getFirstPost = async () => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/posts");

//   if (!res.ok) {
//     throw new Error(`HTTP error: ${res.status}`);
//   }

//   const data = await res.json();
//   return data[0];
// };

// Promise.all([getFirstUser(), getFirstPost()])
//   .then(([user, post]) => {
//     console.log("User:", user);
//     console.log("Post:", post);
//   })
//   .catch((err) => console.error(err));

// 9. შექმენი 3 Promise, რომლებიც სხვადასხვა დროში (1, 2 და 3 წამში) დასრულდება
// და resolve-ით დააბრუნებს "პირველი", "მეორე", "მესამე".
// Promise.race-ით დაბეჭდე, რომელი დასრულდა პირველი,
// Promise.all-ით კი ყველა შედეგი ერთად.

// ✅ Solution
// const promise1 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("პირველი");
//   }, 1000);
// });
// const promise2 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("მეორე");
//   }, 2000);
// });
// const promise3 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("მესამე");
//   }, 3000);
// });
// const promises = [promise1, promise2, promise3];

// Promise.race(promises).then((result) => console.log(result));
// Promise.all(promises).then((result) => console.log(result));
