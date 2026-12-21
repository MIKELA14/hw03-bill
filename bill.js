// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;
const totalShare = bill / friends;

const isEven = friends % 2 === 0

console.log(`ანგარიში: ${bill}`);
console.log(`მეგობრების რაოდენობა: ${friends}`);
console.log(`თითოეული მეგობრის მთელი წილი: ${share}`);
console.log(`ნაშთი: ${leftover}`);
console.log(`თითოეული მეგობრის სრული წილი: ${totalShare}`);
console.log(`მეგობრების რაოდენობა ლუწია: ${isEven}`);

const enoughAmount = wallet >= share && bill > 0;

console.log(`საფულეში საკმარისი თანხაა და ანგარიში 0-ზე მეტია: ${enoughAmount}`);

const notNumber = Number("ten")
console.log(`Number("ten"): ${notNumber}`);

// Number("ten") აჩვენებს NaN-ს, რადგან გამოყენებული სიმბოლოები არ არის ციფრები(ასოებია).