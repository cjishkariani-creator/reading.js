
// reading.js - a week of reading

let sum = 0;
let bigDays = 0;

for (let day = 1; day <= 7; day++) {
  const pages = 10 + day;

  if (day === 4) {
    continue;
  }

  sum += pages;

  if (pages > 13) {
    bigDays++;
  }
}

const average = sum / 6;

let bookPages = 0;
let bookDays = 0;

while (bookPages < 200) {
  bookPages += 15;
  bookDays++;
}

console.log("სულ წაკითხული გვერდები:", sum);
console.log("13-ზე მეტი გვერდის დღეები:", bigDays);
console.log("საშუალო:", average);
console.log("200-გვერდიანი წიგნის წაკითხვის დღეები:", bookDays);
