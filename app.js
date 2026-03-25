// **Data Types Practice**

// A1
var num = "1234"
alert(typeof (num))

var num1 = Number(1234)
alert(typeof (num1))

var num2 = false
alert(typeof (num2))

// A2
var alphabet = "1234"
var counts = Number(alphabet)
alert(typeof (counts))

// A3
var alpha1 = "5"
var alpha2 = 5
var alpha3 = alpha1 == alpha2
var alpha4 = alpha1 === alpha2
alert(alpha4)

// **If-Else Practice**

// A1
var numb1 = Number(prompt("Enter Your 1st Number"));
var numb2 = Number(prompt("Enter Your 2nd Number"));
if (numb1 > numb2) {
    alert("Number 1 Is The Answer")
} else {
    alert("Number 2 Is The Answer")
}

// A2
var count1 = Number(prompt("Enter Your 1st Number"));
var count2 = Number(prompt("Enter Your 2nd Number"));
var count3 = Number(prompt("Enter Your 3rd Number"));

if (count1 > count2 && count1 > count3) {
    alert("First number is the largest");
}
else if (count2 > count1 && count2 > count3) {
    alert("Second number is the largest");
}
else {
    alert("Third number is the largest");
}

// A3
var num = prompt("Enter a number");
if (num > 0) {
    alert("Positive Number");
}
else if (num < 0) {
    alert("Negative Number");
}
else {
    alert("Zero");
}

// **Function Practice**

// A1
function Percentage() {
    var marks = Number(prompt("Enter Your Obtained Marks"));
    var totalMarks = Number(prompt("Enter The Total Marks"));
    var percentage = (marks / totalMarks) * 100;
    alert("Your Percentage is: " + percentage + "%");
}
Percentage()

// A2
function findNumber() {
    var user = Number(prompt("Enter Your Number Here To Find Its Even Or Odd"));
    if (user % 2 == 0) {
        alert("Even Number")
    } else {
        alert("Odd Number")
    }
}
findNumber()

A3
function Temperature() {
    var findtem = Number(prompt("Enter Temperature in Celsius"));
    var fahrenheit = (findtem * 9 / 5) + 32;
    alert(+ fahrenheit + "°F");
}
Temperature();

// **Array Practice**

// A1
var arr1 = ["30", "70", "10", "40", "90", "60", "20", "80", "50", "100"];
var max = Math.max(...arr1)
var min = Math.min(...arr1)
alert("Maximum:" + max)
alert("Minimum:" + min)

// A2
var list = [10, 20, 30, 40, 90, 60, 20, 80, 50, 70, 100];
var sum = list.reduce((total, num) => total + num, 0);
console.log("Sum of list:", sum);

// A3
var arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

var evenNumbers = arr.filter(function (num) {
    return num % 2 === 0;
});

console.log("Even Numbers:", evenNumbers);





// **Loop Practice**

// A1
for (var i = 1; i < 11; i++) {
    console.log(i);
}

// A2
for (var i = 0; i <= 50; i += 2) {
    console.log(i);
}

// A3
for (var i = 1; i <= 50; i += 2) {
    console.log(i)
}