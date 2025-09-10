function checkNumber(operation) {
    let num = document.getElementById("numberInput").value;
    let resultText = "";
    
    if (num === "") {
        document.getElementById("result").innerText = "Please enter a number.";
        return;
    }
    
    num = parseInt(num);
    
    switch(operation) {
        case "even":
            resultText = isEven(num) ? "Even Number" : "Not an Even Number";
            break;
        case "prime":
            resultText = isPrime(num) ? "Prime Number" : "Not a Prime Number";
            break;
        case "palindrome":
            resultText = isPalindrome(num) ? "Palindrome Number" : "Not a Palindrome Number";
            break;
        case "armstrong":
            resultText = isArmstrong(num) ? "Armstrong Number" : "Not an Armstrong Number";
            break;
        case "strong":
            resultText = isStrong(num) ? "Strong Number" : "Not a Strong Number";
            break;
    }
    
    document.getElementById("result").innerText = resultText;
}

function isEven(n) {
    return n % 2 === 0;
}

function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

function isPalindrome(n) {
    let str = n.toString();
    return str === str.split('').reverse().join('');
}

function isArmstrong(n) {
    let sum = 0, temp = n;
    let digits = n.toString().length;
    while (temp > 0) {
        let digit = temp % 10;
        sum += Math.pow(digit, digits);
        temp = Math.floor(temp / 10);
    }
    return sum === n;
}

function isStrong(n) {
    function factorial(x) {
        return x === 0 ? 1 : x * factorial(x - 1);
    }
    let sum = 0, temp = n;
    while (temp > 0) {
        let digit = temp % 10;
        sum += factorial(digit);
        temp = Math.floor(temp / 10);
    }
    return sum === n;
}