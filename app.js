//chap 17-20 Q1//
var multi_arr= [
    [],[]
];

    //==== Q2 ====//
    var multiArray=[
        [1,2,3],
        [3,2,1],
        [2,3,1]
    ];
    for (var i = 1; i <= 10; i++) {
    console.log(i);}

    //==== Q3 ====//
console.log("Counting:");
for (var i = 1; i <= 10; i++) {
    console.log(i);
}   

    //==== Q4 ====//
    var num= prompt( "enter a number to show its multiplication table", 5);
     var num2 =prompt("Enter length of multiplication table:");
     console.log("Multiplication Table of " + num);
console.log("Length " + num2);
 for (var i = 1; i <= num2; i++) {
 console.log(num + " x " + i + " = " + (num * i));
}

// ==== Q5 ====//
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
document.write("Element at index 0 is " + fruits[0] + "<br>");
document.write("Element at index 1 is " + fruits[1] + "<br>");
document.write("Element at index 2 is " + fruits[2] + "<br>");
document.write("Element at index 3 is " + fruits[3] + "<br>");
document.write("Element at index 4 is " + fruits[4] + "<br><br>");

//==== Q6 ====//
console.log("Counting:");
for (var i = 1; i <= 15; i++) {
    console.log(i);
}
console.log("Reverse Counting:");
for (var i = 15; i >= 1; i--) {
    console.log(i);
}
console.log("Even:");
for (var i = 0; i <= 20; i += 2) {
    console.log(i);
}
console.log("Odd:");
for (var i = 1; i < 20; i += 2) {
    console.log(i);
}
console.log("Series:");
for (var i = 2; i <= 20; i += 2) {
    console.log(i + "k");
}

//==== Q7 ====//
var a = ["cake", "apple pie", "cookie", "chips", "patties"];
var search_by_user= prompt("welcome to meow meow bakery.What do you want to order Sir/Ma'am");
var found = false;
for (var i = 0; i < a.length; i++) {
    if (a[i].toLowerCase() === search_by_user.toLowerCase()) {
        found = true;
        alert(search_by_user + " is available at index " + i + " in our bakery.");
        break;
    }
}
if (!found) {
    alert("We are sorry. " + search_by_user + " is not available in our bakery.");
}

//==== Q8 ====//
var no = [24, 53, 78, 91, 12];
var largest= no[0];
for (var i = 1; i < no.length; i++) {
    if (no[i] > largest) {
        largest = no[i];
    }
}
document.write("the largest number is " + largest + "<br>");

//==== Q9 ====//
var no2 = [24, 53, 78, 91, 12];
var smallest = no2[0];
for (var i = 1; i < no2.length; i++) {
    if (no2[i] < smallest) {
        smallest = no2[i];
    }
}
document.write("The smallest number is " + smallest +"<br>");

//==== Q10 ====//
for (var i = 5; i <= 100; i += 5) {
    console.log(i);
}
