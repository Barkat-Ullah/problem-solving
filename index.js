//* 1: Array Filtering and Mapping

const data = [
  { name: "Samiya", age: 25, gender: "female" },
  { name: "Rakib", age: 30, gender: "male" },
  { name: "khadija", age: 28, gender: "female" },
  { name: "Hassan", age: 35, gender: "male" },
];
const femaleFilter = data
  .filter((item) => item.gender !== "female")
  .map((person) => person.name);
// console.log(femaleFilter);

//* 2: Object Manipulation
const books = [
  { title: "physics", author: "Rakib", year: 2024 },
  { title: "Chemistry", author: "Hassan", year: 2022 },
  { title: "Biology", author: "Khan", year: 2025 },
];

const result = books.map((book) => book.title);
// console.log(result);

//* 3: Sorting Objects
const cars = [
  { make: "Toyota", model: "Corolla", year: 2010 },
  { make: "Ford", model: "Mustang", year: 2005 },
  { make: "Honda", model: "Civic", year: 2018 },
];

const resultCar = cars.slice().sort((a, b) => a.year - b.year);
// console.log(resultCar);
//* 4: Array Reduction
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const resultNumbers = numbers.reduce(
  (sum, num) => (num % 2 === 0 ? sum + num : sum),
  0
);
// console.log(resultNumbers);
//* 5: Leap Year Checker
const isLeapYear = (year) => {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
};
// console.log(isLeapYear(2000));
// console.log(isLeapYear(2002));
