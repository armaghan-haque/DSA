// Find the Longest Word in a Sentence



let sentence = "JavaScript is a powerful programming language";

let words = sentence.split(" ");
let longestWord = "";

for (let word of words) {
    if (word.length > longestWord.length) {
        longestWord = word;
    }
}

console.log("Longest word:", longestWord);
console.log("Length:", longestWord.length);