//answer1

var number1 = 10;

var template = 'Result:<br>';
template = template + 'The value of a is: ' + number1 + '<br>';

template = template + '...................................' + '<br>';

template = template + 'The value of ++a is: ' + (++number1) + '<br>';
template = template + 'Now the value of a is: ' + (number1) + '<br>';
template = template  + '<br>';

template = template + 'The value of a++ is: ' + (number1++) + '<br>';
template = template + 'Now the value of a is: ' + (number1) + '<br>';
template = template  + '<br>';

template = template + 'The value of --a is: ' + (--number1) + '<br>';
template = template + 'Now the value of a is: ' + (number1) + '<br>';
template = template  + '<br>';

template = template + 'The value of a-- is: ' + (number1--) + '<br>';
template = template + 'Now the value of a is: ' + (number1) + '<br>';

document.write(template);

//answer 2
var a=2, b=1;
var result = --a - --b + ++b + b--;

//answer 3
let name = prompt("Enter your name");

document.write("Hello " + name +  ". Welcome to the site " +'<br>');

//answer 5

var multiply_num = +prompt("Enter number to see table", 5);

var template = "";

template = template + "Table of " + multiply_num;
template = template + "<br>";

template = template + multiply_num + "X" + (1) + "=" + (multiply_num * 1);
template = template + "<br>";

template = template + multiply_num + "X" + (2) + "=" + (multiply_num * 2);
template = template + "<br>";

template = template + multiply_num + "X" + (3) + "=" + (multiply_num * 3);
template = template + "<br>";

template = template + multiply_num + "X" + (4) + "=" + (multiply_num * 4);
template = template + "<br>";

template = template + multiply_num + "X" + (5) + "=" + (multiply_num * 5);
template = template + "<br>";

template = template + multiply_num + "X" + (6) + "=" + (multiply_num * 6);
template = template + "<br>";

template = template + multiply_num + "X" + (7) + "=" + (multiply_num * 7);
template = template + "<br>";

template = template + multiply_num + "X" + (8) + "=" + (multiply_num * 8);
template = template + "<br>";

template = template + multiply_num + "X" + (9) + "=" + (multiply_num * 9);
template = template + "<br>";

template = template + multiply_num + "X" + (10) + "=" + (multiply_num * 10);
template = template + "<br>";

document.write(template);
