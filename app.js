//problem 1

function power(a, b) {
    let result = 1;
    for (let i = 1; i <= b; i++) {
        result *= a;
    }
    return result;
}
console.log(power(2, 3));
//problem 2
function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        return "Leap Year";
    } else {
        return "Not a Leap Year";
    }
}
console.log(isLeapYear(2020));
//problem 3
function calculateS(a, b, c) {
    return (a + b + c) / 2;
}

function areaOfTriangle(a, b, c) {
    let S = calculateS(a, b, c);
    let area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
    return area;
}

console.log(areaOfTriangle(3, 4, 5));
//problem 4
function average(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}

function percentage(m1, m2, m3) {
    return ((m1 + m2 + m3) / 300) * 100;
}

function mainFunction(m1, m2, m3) {
    let avg = average(m1, m2, m3);
    let per = percentage(m1, m2, m3);

    console.log("Average:", avg);
    console.log("Percentage:", per + "%");
}
//problem 5
mainFunction(80, 90, 85);
function customIndexOf(str, char) {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return i;
        }
    }
    return -1;
}
console.log(customIndexOf("hello", "l"));
//problem 6
function removeVowels(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        let ch = str[i].toLowerCase();
        if (
            ch !== "a" &&
            ch !== "e" &&
            ch !== "i" &&
            ch !== "o" &&
            ch !== "u"
        ) {
            result += str[i];
        }
    }

    return result;
}

console.log(removeVowels("Hello World"));
//prolem 7
function countVowelPairs(text) {
    let count = 0;
    for (let i = 0; i < text.length - 1; i++) {
        let pair = text[i].toLowerCase() + text[i + 1].toLowerCase();
        switch (pair) {
            case "ea":
            case "ee":
            case "oo":
            case "ui":
            case "ai":
            case "ie":
                count++;
                break;
        }
    }
    return count;
}
console.log(countVowelPairs("Pleases read this application and give me gratuity"));
//problem 8
function meters(km) {
    return km * 1000;
}
function feet(km) {
    return km * 3280.84;
}
function inches(km) {
    return km * 39370.1;
}
function centimeters(km) {
    return km * 100000;
}
let km = 5;

console.log("Meters:", meters(km));
console.log("Feet:", feet(km));
console.log("Inches:", inches(km));
console.log("Centimeters:", centimeters(km));
//problem 9
function overtimePay(hours) {
    if (hours > 40) {
        return (hours - 40) * 12;
    } else {
        return 0;
    }
}
console.log(overtimePay(45));
//problem 10
function currencyNotes(amount) {
    let hundreds = Math.floor(amount / 100);
    amount = amount % 100;

    let fifties = Math.floor(amount / 50);
    amount = amount % 50;

    let tens = Math.floor(amount / 10);

    console.log("100 notes:", hundreds);
    console.log("50 notes:", fifties);
    console.log("10 notes:", tens);
}
currencyNotes(370);