// TODO: Create a function that validates user input
function validateUserInput(name, age, email) {
  if (typeof name !== "string" || name.trim() === "") {
    return "Name must be a non-empty string";
  }
  if (typeof age !== "number" || age <= 0) {
    return "Age must be a positive number";
  }
  if (typeof email !== "string" || email.trim() === "") {
    return "Please enter a valid email";
  }
  return "Input is valid";
}
console.log(validateUserInput("Yaqeen", 25, "yaqeen@example.com"));
console.log(validateUserInput("Yaqeen", -5, "yaqeen@example.com"));
console.log(validateUserInput("Yaqeen", 25, ""));

// TODO: Create a function that demonstrates multiple error types
function demonstrateErrorTypes() {
  try {
    throw new TypeError("This is a TypeError");
  } catch (error) {
    console.error(error.message);
  }

  try {
    throw new Error("This is a regular Error");
  } catch (error) {
    console.error(error.message);
  }
}

// TODO: Create a collection of helper functions for string manipulation
function capitalizeFirstLetter(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function toUpperCase(str) {
  return str.toUpperCase();
}

function toLowerCase(str) {
  return str.toLowerCase();
}

function reverseString(str) {
  return str.split("").reverse().join("");
}

function countCharacters(str) {
  return str.length;
}

console.log(capitalizeFirstLetter("hello"));
console.log(toUpperCase("hello"));
console.log(toLowerCase("hello"));
console.log(reverseString("hello"));
console.log(countCharacters("hello"));

// TODO: Create helper functions for array operations
function findMaxInArray(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return "Input must be a non-empty array";
  }
  return Math.max(...arr);
}
console.log(findMaxInArray([1, 2, 3, 4, 5])); // Output: 5
