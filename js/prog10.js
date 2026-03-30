// 10. Calculate simple interest.

let p = 10;
let r = 30;
let t = 20;

let simpleInterest = (p > 0 && r > 0 && t > 0)
    ? (p * r * t) / 100
    : "Invalid input";

console.log(simpleInterest);