
// 1. Creating Strings
let str = "JavaScript";
let name = "Shraddha";

console.log("Original String:", str);
console.log("Name:", name);

// 2. length
console.log("Length:", str.length);

// 3. toUpperCase()
console.log("Uppercase:", str.toUpperCase());

// 4. toLowerCase()
console.log("Lowercase:", str.toLowerCase());

// 5. charAt()
console.log("Character at index 2:", str.charAt(2));

// 6. at()
console.log("Last character:", str.at(-1));

// 7. indexOf()
console.log("Index of S:", str.indexOf("S"));

// 8. lastIndexOf()
let text = "hello world hello";
console.log("Last index of hello:", text.lastIndexOf("hello"));

// 9. slice()
console.log("Slice:", str.slice(0, 4));

// 10. substring()
console.log("Substring:", str.substring(4, 10));

// 11. replace()
let msg = "Hello World";
console.log("Replace:", msg.replace("World", "JavaScript"));

// 12. replaceAll()
let fruits = "apple apple apple";
console.log("Replace All:", fruits.replaceAll("apple", "mango"));

// 13. trim()
let spaces = "   Hello World   ";
console.log("Trim:", spaces.trim());

// 14. includes()
console.log("Includes Java:", str.includes("Java"));

// 15. startsWith()
console.log("Starts With Java:", str.startsWith("Java"));

// 16. endsWith()
console.log("Ends With Script:", str.endsWith("Script"));

// 17. concat()
let a = "Hello";
let b = "World";
console.log("Concat:", a.concat(" ", b));

// 18. split()
let sentence = "Apple, Mango, Banana";
console.log("Split:", sentence.split(", "));

// 19. repeat()
console.log("Repeat:", "Hello ".repeat(3));

// 20. padStart()
let num = "5";
console.log("Pad Start:", num.padStart(3, "0"));

// 21. padEnd()
console.log("Pad End:", num.padEnd(3, "0"));

