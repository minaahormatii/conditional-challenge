// 1

const obj1 = {
  id: 1,
  name: "Mina",
};

const obj2 = {
  address: "123 fake st",
  phone: "123-456-7887",
};

const merged = { ...obj1, ...obj2 };
console.log(merged);

// 2

// if
function largestNum(num1, num2) {
  if (num1 > num2) {
    return num1;
  } else {
    return num2;
  }
}

console.log(largestNum(9, 12));
console.log(largestNum(25, 10));
console.log(largestNum(7, 7));

// ternary
function largestNum(num1, num2) {
  return num1 > num2 ? num1 : num2;
}

console.log(largestNum(9, 12));
console.log(largestNum(25, 10));
console.log(largestNum(7, 7));

// 3
function titleCase(str) {
  let words = str.split(" ");
  let result = "";

  for (let i = 0; i < words.length; i++)
    result += words[i][0].toUpperCase() + words[i].slice(1) + " ";

  return result;
}
console.log(titleCase("I am a sentence"));

// 4

function alphabeticOrder(str) {
  return str.replaceAll(" ", "").toLowerCase().split("").sort().join("");
}

console.log(alphabeticOrder("Hi there"));
