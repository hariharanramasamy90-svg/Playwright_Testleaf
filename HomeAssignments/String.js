// Example 1 & 2: Length of the Last Word
function lengthOfLastWord(s) {
  // Trim the string to remove leading/trailing spaces
  s = s.trim();

  // Split into words
  const words = s.split(" ");

  // Get the last word
  const lastWord = words[words.length - 1];

  // Return its length
  return lastWord.length;
}

console.log(lengthOfLastWord("Hello World")); // Output: 5
console.log(lengthOfLastWord(" fly me to the moon ")); // Output: 4

// Example 3: Check if two strings are anagrams
function isAnagram(str1, str2) {
  // Remove spaces and convert to lowercase
  str1 = str1.replace(/\s+/g, "").toLowerCase();
  str2 = str2.replace(/\s+/g, "").toLowerCase();

  // Sort characters
  const sortedStr1 = str1.split("").sort().join("");
  const sortedStr2 = str2.split("").sort().join("");

  // Compare sorted strings
  return sortedStr1 === sortedStr2;
}

// --- Testing the functions ---

// Example 3
console.log(isAnagram("listen", "silent")); // Output: true
console.log(isAnagram("hello", "world"));   // Output: false