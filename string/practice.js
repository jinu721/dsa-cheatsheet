function reverseString(str) {
    return str.split('').reverse().join('');
}

function isPalindrome(str) {
    const cleanedStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleanedStr === cleanedStr.split('').reverse().join('');
}

function countVowels(str) {
    return (str.match(/[aeiouAEIOU]/g) || []).length;
}

function removeDuplicateCharacters(str) {
    return [...new Set(str)].join('');
}

function replaceCharacterAtIndex(str, index, replacement) {
    return str.slice(0, index) + replacement + str.slice(index + 1);
}

function capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function findLongestWord(str) {
    const words = str.split(' ');
    let longest = '';
    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
}

function stringToCamelCase(str) {
    return str.split(' ').map((word, index) => 
        index === 0 ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join('');
}

function countOccurrences(str, subStr) {
    return (str.split(subStr).length - 1);
}

function findFirstNonRepeatingCharacter(str) {
    for (let i = 0; i < str.length; i++) {
        if (str.indexOf(str[i]) === str.lastIndexOf(str[i])) {
            return str[i];
        }
    }
    return null;
}
