"use strict";

import { randomPersonData } from "./data.js";
console.log(randomPersonData[0]);

const personDataSample = [
  {
    name: "Marianna",
    surname: "Markovič",
    gender: "female",
    region: "Slovakia",
    age: 33,
    title: "mrs",
    phone: "(987) 323 6204",
    birthday: { dmy: "29/08/1987", mdy: "08/29/1987", raw: 557253462 },
    email: "marianna87@example.com",
    password: "Markovič87*^",
    credit_card: {
      expiration: "1/22",
      number: "9879-9658-8306-9662",
      pin: 3776,
      security: 828,
    },
    photo: "https://uinames.com/api/photos/female/13.jpg",
  },
  {
    name: "Gejza",
    surname: "Riška",
    gender: "male",
    region: "Slovakia",
    age: 31,
    title: "mr",
    phone: "(497) 712 2456",
    birthday: { dmy: "22/09/1989", mdy: "09/22/1989", raw: 622502898 },
    email: "gejzariška@example.com",
    password: "Riška89({",
    credit_card: {
      expiration: "2/26",
      number: "7853-2037-7965-2370",
      pin: 5421,
      security: 622,
    },
    photo: "https://uinames.com/api/photos/male/16.jpg",
  },
];

// const exp = "2/26";
const cutOff = new Date(2022, 6);

function parseExpiration(exp) {
  const [month, year] = exp.split("/");
  const fullYear = Number("20" + year);
  return new Date(fullYear, month - 1);
}

const validAfter2024 = randomPersonData
  .filter((person) => {
    const expiration = person.credit_card.expiration;
    const expDate = parseExpiration(expiration);
    return expDate > cutOff;
  })
  .slice(0, 26)
  .sort((a, b) => {
    const dateA = parseExpiration(a.credit_card.expiration);
    const dateB = parseExpiration(b.credit_card.expiration);

    return dateA - dateB; // earlier date first});
  });

// console.log(validAfter2024);
validAfter2024.forEach((person) => {
  const info = {
    firstName: person.name,
    lastName: person.surname,
    creditCardNumber: person.credit_card.number,
    creditCardNumberExpiration: person.credit_card.expiration,
    phoneNumber: person.phone,
  };
  // console.log(info);
});

const infoObj = {
  name: "Marianna",
  surname: "Markovič",
  gender: "female",
  region: "Slovakia",
  age: 33,
  title: "mrs",
  phone: "(987) 323 6204",
  birthday: { dmy: "29/08/1987", mdy: "08/29/1987", raw: 557253462 },
  email: "marianna87@example.com",
  password: "Markovič87*^",
  credit_card: {
    expiration: "1/22",
    number: "9879-9658-8306-9662",
    pin: 3776,
    security: 828,
  },
  photo: "https://uinames.com/api/photos/female/13.jpg",
};
const jsonObj = JSON.stringify(infoObj);
console.log(jsonObj);
const jsonString = JSON.parse(jsonObj);
console.log(jsonString);
const x = [1, 2, 3];
const y = [1, 2, 3];

function compareArr(a, b) {
  if (a.length !== b.length) {
    return false;
  }
  return a.every((element, index) => element === b[index]);
}
// console.log(compareArr(x, y));

// Higher order functions exercises
// 1. Logger wrapper
const fn = function () {
  console.log("Done");
};
const runWithLog = function (fn) {
  console.log("Running ...");
  console.log("Saving data");
  fn();
};
runWithLog(fn);

// 2. Repeat task;

const action = () => console.log("push");
const repeat = (n, action) => {
  for (let i = 0; i < n; i++) {
    action();
  }
};
repeat(2, action);

// 3. Customer filter (Data processing )

const testFn = (n) => n > 10;
const arr = [10, 20, 5, 40, 1, 4, 9, 15, 24, 67, 90, 6];
const emptyArr = [];
const filterArr = (arr, testFn) => {
  for (const item of arr) {
    if (testFn(item)) {
      emptyArr.push(item);
    }
  }
};
filterArr(arr, testFn);
console.log(emptyArr.slice().sort());

// 4. Custom map
const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const transformFn = (value) => value * 2;
const transformedArr = [];
// const newArr = array.map(transformFn);
const transformArr = (array, transformFn) => {
  for (const item of array) {
    transformedArr.push(transformFn(item));
  }
};
transformArr(array, transformFn);
console.log(transformedArr);
// console.log(newArr);

// 4. Permission checker
const actionGranted = () => console.log("Access granted!");
const actionDenied = () => console.log(" Access denied, try later ");
// const isAdmin = prompt("Enter your password?");
const withPermission = (user, actionGranted, actionDenied) => {
  if (user === "amirukbazgi1986") {
    actionGranted();
  } else {
    actionDenied();
  }
};
// withPermission(isAdmin, actionGranted, actionDenied);

// 5. Input Validator
// const input = prompt("Enter your email address");
const validatorFn = (value) => value.includes("@");

const handleInput = (input, validatorFn) => {
  if (validatorFn(input)) {
    console.log("valid Email");
  } else {
    console.log("Invalid email");
  }
};
// handleInput(input, validatorFn);

// 6. Timing a function (performance and control)
const counterFn = () => {
  for (let i = 0; i < 10000; i++) {}
};

const measureTime = (counterFn) => {
  let startTime = performance.now();
  counterFn();
  let endTime = performance.now();
  let timeDiff = endTime - startTime;
  console.log(`The function took ${timeDiff} ms to finish its work.`);
};
//7. measureTime(counterFn);
const randomFn = () => {
  if (Math.random() < 0.7) throw "fail";
  console.log("success");
};

const retry = (randomFn, attempt) => {
  try {
    randomFn();
  } catch (error) {
    console.log(error);
    attempt--;
    if (attempt > 0) {
      console.log("Failed, attempts left:", attempt);

      retry(randomFn, attempt);
    } else {
      console.log("All attempts failed");
    }
  }
};

// retry(randomFn, 5);

// 8. Pipeline (very powerful)
const f1 = (n) => n + 2;
const f2 = (n) => n * 10;
const f3 = (n) => n - 5;

const pipe = (num, ...functions) => {
  let result = num;
  for (let i = 0; i < functions.length; i++) {
    result = functions[i](result);
  }
  return result;
};
// console.log(pipe(3, f1, f2, f3));

// 9. Control and behaviour
const conditionFn = () => {
  const inlog = prompt("Enter your password");
  if (inlog === "amir@hot.nl") {
    return true;
  } else {
    return false;
  }
};

const actionFn = () => console.log("Login successful");

const runIf = (conditionFn, actionFn) => {
  if (conditionFn()) {
    actionFn();
  } else {
    console.log("Login denied, try again");
  }
};
// runIf(conditionFn, actionFn);

// 10. Confirm before action
const deleteAccount = () =>
  console.log("Your items from your cart has been deleted successfully");

const confirmationFn = () => {
  const confirmValue = confirm(
    "Are you sure really want to delete your items form your cart?"
  );
  if (confirmValue) {
    deleteAccount();
  } else {
    withConfimation(confirmationFn);
  }
};

const withConfimation = (confirmationFn) => {
  const inputValue = prompt("Do you want to proceed to paying? yes / no");
  if (inputValue === "yes") {
    console.log("thanks for your payment");
  } else {
    confirmationFn();
  }
};
// withConfimation(confirmationFn);

// 11. Button Click simulator (UI and events)

const handlerSave = () => console.log("Saving....");
const handlerDelete = () => console.log("Deleting... ");
const onClick = (handlerSave) => handlerSave();
// onClick(handlerSave);

// 12. Input Formatter

const formatterFn = (value) => value.trim().toUpperCase();
const formatInput = (value, formatterFn) => {
  const returnedValue = formatterFn(value);
  console.log(returnedValue);
};
// formatInput("lamiek", formatterFn);

// 13. Discount Engine (Data and business logic)
const discount1 = (value) => value * 0.9;
const discount2 = (value) => value - 20;
const applyDiscount = (price, number) => {
  if (number === 1) {
    const discountValue1 = discount1(price);
    console.log(`The product is ${discountValue1}% off.`);
  }
  if (number === 2) {
    const discountValue2 = discount2(price);
    console.log(`The product is ${discountValue2} euro off.`);
  }
};
// applyDiscount(100, 2);

// 14. Logger wrapper (System-level patterns)
const runFn = () => {
  console.log("Run function has finished it execution");
};
const withLogging = (fn) => {
  console.log("started");
  runFn();
  console.log("Finished");
};
// withLogging(runFn);

// 15. API error handler
const apiFn = () => {
  if (Math.random() < 0.5) throw "Fail";
  console.log("request is successful.");
};
const safe = (fn) => {
  try {
    fn();
  } catch (error) {
    console.error(error);
  }
};
// safe(apiFn);

// 16. validation pipeline

const v1 = (n) => n.includes("@");
const v2 = (n) => n.length > 5;
const validate = (email, ...functions) => {
  let result = email;
  for (const fn of functions) {
    if (!fn(result)) return false;
  }
  return true;
};
// console.log(validate("amil@hot.nl", v1, v2));

// function practice exercise
