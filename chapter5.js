//answer 1
var num1 = 4;
var num2 = 8;

var sum = num1 + num2;
document.write("The sum of " + num1 + " and " + num2 + " is " + sum + "<br>");

//answer 2
var num1 = 8;
var num2 = 4;

var subtraction = num1 - num2;
var multiplication = num1 * num2;
var division = num1 / num2;
var modulus = num1 % num2;

document.write("The difference of " + num1 + " and " + num2 + " is " + subtraction + "<br>");
document.write("The product of " + num1 + " and " + num2 + " is " + multiplication + "<br>");
document.write("The quotient of " + num1 + " and " + num2 + " is " + division + "<br>");
document.write("The modulus of " + num1 + " and " + num2 + " is " + modulus + "<br>");


//answer 3
var some_number;

var template = "";
template = template + "Value after variable declaration is:??";
template = template + "<br>";

document.write(template);

some_number = 10;
template = "";
template = template + "Initial value:" + some_number;
template = template + "<br>";

document.write(template);

some_number++;
template = "";
template = template + "Value after increment is:" + some_number;
template = template + "<br>";

document.write(template);

some_number = some_number + 7;

template = "";
template = template + "Value after addition with 7 is:" + some_number;
template = template + "<br>";

document.write(template);

some_number--;

template = "";
template = template + "Value after decrement is:" + some_number;
template = template + "<br>";

document.write(template);

some_number = some_number / 3;

template = "";
template = template + "The remainder is:" + some_number + "<br>";

document.write(template);

//answer 4
var movie_ticket_price = 1000;
var num_of_tickets = 5;

document.write("Total cost to buy " + num_of_tickets + " tickets to a movie is " + (num_of_tickets * movie_ticket_price) + "PKR" + "<br>");

//answer 5
var number_for_table_multiplication = 4;
var template = "";

template = template + "Table of " + number_for_table_multiplication;
template = template + "<br>";

template = template + number_for_table_multiplication + "X" + (1) + "=" + (number_for_table_multiplication * 1);
template = template + "<br>";

template = template + number_for_table_multiplication + "X" + (2) + "=" + (number_for_table_multiplication * 2);
template = template + "<br>";

template = template + number_for_table_multiplication + "X" + (3) + "=" + (number_for_table_multiplication * 3);
template = template + "<br>";

template = template + number_for_table_multiplication + "X" + (4) + "=" + (number_for_table_multiplication * 4);
template = template + "<br>";

template = template + number_for_table_multiplication + "X" + (5) + "=" + (number_for_table_multiplication * 5);
template = template + "<br>";

template = template + number_for_table_multiplication + "X" + (6) + "=" + (number_for_table_multiplication * 6);
template = template + "<br>";

template = template + number_for_table_multiplication + "X" + (7) + "=" + (number_for_table_multiplication * 7);
template = template + "<br>";

template = template + number_for_table_multiplication + "X" + (8) + "=" + (number_for_table_multiplication * 8);
template = template + "<br>";

template = template + number_for_table_multiplication + "X" + (9) + "=" + (number_for_table_multiplication * 9);
template = template + "<br>";

template = template + number_for_table_multiplication + "X" + (10) + "=" + (number_for_table_multiplication * 10);
template = template + "<br>";

document.write(template);

//answer 6
var temp_celsius = 50;
var temp_farenheit = 70;

var converted_farenheit = (temp_celsius * (9/5) ) + 32;
var converted_celsius = (temp_farenheit - 32) * (5/9);


document.write(temp_celsius + "°C is " + converted_farenheit + "°F");
document.write("<br>");
document.write(temp_farenheit + "°F is " + converted_celsius + "°C" + "<br>");

//answer 7
var quantity_item1 = 3;
var quantity_item2 = 7;

var price_item1 = 650;
var price_item2 = 100;

var shipping_charges = 100;

var total_bill = (quantity_item1 * price_item1) + (quantity_item2 * price_item2) + shipping_charges;

document.write("<h1>Shopping Cart</h1>");
document.write("<br><br>");

document.write("Price of item1 is " + price_item1 + "<br>");
document.write("Quantity of item1 is " + quantity_item1 + "<br>");

document.write("Price of item2 is " + price_item2 + "<br>");
document.write("Quantity of item2 is " + quantity_item2 + "<br>");

document.write("Shipping Charges " + shipping_charges + "<br>");

document.write("Total cost of your order is  " + total_bill + "<br>");

//answer 8
var total_marks = 550;
var marks_obtained = 396;

var percentage = (marks_obtained / total_marks) * 100;

document.write("<h1>Marks Sheet</h1>");
document.write("<br><br>");

document.write("Total marks: " + total_marks + "<br>");
document.write("Obtained marks: " + marks_obtained + "<br>");

document.write("Percentage: " + percentage + "<br>");


//answer 9
var dollar_value = 10;
var riyal_value = 25;

var usd_exchange_rate = 104.80;
var riyal_exchange_rate = 28;

var pkr_amount = (dollar_value * usd_exchange_rate) + (riyal_value * riyal_exchange_rate);

document.write("<h1>Currency in PKR</h1>");
document.write("<br><br>");

document.write("Total Currency in PKR: " + pkr_amount + "<br>");


//answer 10
var ini_number = 9;
( (ini_number + 5) * 10 ) / 2;


//answer 11
var current_year = 2025;
var person_birthYear = 1992;

var age1 = current_year - person_birthYear;
var age2 = age1 - 1;

document.write("<h1>Age Calculator</h1>");
document.write("<br><br>");

document.write("Current Year: " + current_year + "<br>");
document.write("Birth Year: " + person_birthYear + "<br>");
document.write("They are either " + age2 + " or " + age1 + "<br>");


//answer 12
var circle_radius = 15;
var circle_circumference = 2 * (22/7) * circle_radius;
var circle_area = (22/7) * (circle_radius)**2;

document.write("<h1>The Geometrizer</h1>");
document.write("<br><br>");

document.write("Radius of a circle: " + circle_radius + "<br>");
document.write("The circumference is: " + circle_circumference + "<br>");
document.write("The area is: " + circle_area  + "<br>");

//answer 13
var favorite_snack = 'Snickers';
var current_age = 32;
var max_age = 64;
var snack_per_day = 1;

var num_of_days_in_year = 365;

let years_remaining = max_age - current_age;
let days_remaining = (years_remaining * num_of_days_in_year);
let snacks_needed = days_remaining * snack_per_day;


document.write("<h1>The Lifetime Supply Calculator</h1>");
document.write("<br><br>");

document.write("Favourite Snack: " + favorite_snack + "<br>");
document.write("Current Age: " + current_age + "<br>");
document.write("Estimated Max Age: " + max_age  + "<br>");
document.write("Amount of snacks per day: " + snack_per_day  + "<br>");
document.write("You will need " + snacks_needed + " " + favorite_snack + " to last you until the ripe old age of " + max_age + "<br>");