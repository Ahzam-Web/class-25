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

var template = `Initial<br>`;
template = template + `a is ${a}<br>`;
template = template + `b is ${b}<br>`;
template = template + '<br>';

var result = --a;

template = template + `Step 1(--a) <br>`;
template = template + `a is ${a}<br>`;
template = template + `b is ${b}<br>`;

template = template + `result is ${result}<br>`;
template = template + '<br>';

var a=2, b=1;
var result = --a - --b;

template = template + `Step 2(--a - --b) <br>`;
template = template + `a is ${a}<br>`;
template = template + `b is ${b}<br>`;

template = template + `result is ${result}<br>`;
template = template + '<br>';

var a=2, b=1;
var result = --a - --b + ++b;

template = template + `Step 3(--a - --b + ++b) <br>`;
template = template + `a is ${a}<br>`;
template = template + `b is ${b}<br>`;

template = template + `result is ${result}<br>`;
template = template + '<br>';

var a=2, b=1;
var result = --a - --b + ++b + b--;

template = template + `Step 4(--a - --b + ++b + b--) <br>`;
template = template + `a is ${a}<br>`;
template = template + `b is ${b}<br>`;

template = template + `result is ${result}<br>`;
template = template + '<br>';

document.write(template);

//--a;
//this is pre-increment(change first, return later)
//so if we were to put this inside a parenthesis like (--a) this small piece of code will give us 1, 1 will be returned bcoz it is decremented first from the initial value, it is returned later


//--a - --b
//just like pre-increment for 'a' there is also for variable b, so (--b) this small piece of code will give us 0, 0 will be returned bcoz it is decremented from the initial value, it is returned later
// (--a) has given us 1, (--b) has given us 0
//so, 1 - 0 -> 1, after this value of 'a' is 1, value of 'b' is 0


//--a - --b + ++b;
//here the operands before the middle (+) is the same as above which has given 1 as explained above
//since 'b' was decremented once, now it's value is 0, so (++b) this piece of code will first increment 'b' to 1 and return us 1
//finally, (--a - --b) -> 1, (++b) -> 1 so (--a - --b) + ++b -> 2
//after this the current value of 'b' -> 1

//--a - --b + ++b + b--;
//the result after the last expression is 2, the current value of 'b' is 1
//in the last step we have 'b--', which is a post-decrement(return first, change later), so (b--) will give us 1
//finally, (--a - --b + ++b) -> 2, (b--) -> 1, so (--a - --b + ++b + b--) -> 3
//the result of the expression is 3
//the last value of 'a' is 1, the last value of 'b' is 0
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


//answer 6
var subject1_name = prompt("Enter name of 1st subject");
var subject2_name = prompt("Enter name of 2nd subject");
var subject3_name = prompt("Enter name of 3rd subject");

var total_marks = 100;
var main_total = 100 * 3;

var obtained_marks_sub1 = +prompt("Enter obtained marks of 1st subject");
var obtained_marks_sub2 = +prompt("Enter obtained marks of 2nd subject");
var obtained_marks_sub3 = +prompt("Enter obtained marks of 3rd subject");

var total_obtained_marks = (obtained_marks_sub1 + obtained_marks_sub2 + obtained_marks_sub3);

var template = `<table>
    <thead>
        <tr>
            <th>Subject</th>            
            <th>Total Marks</th>
            <th>Obtained Marks</th>
            <th>Percentage</th>
        </tr>
    </thead>
    <tbody>`;

//1st row
template = template + `<tr>
                            <td>
                                ${subject1_name}
                            </td>
                            <td>
                                ${total_marks}
                            </td>
                            <td>
                                ${obtained_marks_sub1}
                            </td>
                            <td>
                            ${ Math.round((obtained_marks_sub1/total_marks) * 100)}%
                            </td>
                        </tr>`;

//2nd row
template = template + `<tr>
                            <td>
                                ${subject2_name}
                            </td>
                            <td>
                                ${total_marks}
                            </td>
                            <td>
                                ${obtained_marks_sub2}
                            </td>
                            <td>
                            ${ Math.round((obtained_marks_sub2/total_marks) * 100)}%
                            </td>
                        </tr>`;

//3rd row
template = template + `<tr>
                            <td>
                                ${subject3_name}
                            </td>
                            <td>
                                ${total_marks}
                            </td>
                            <td>
                                ${obtained_marks_sub3}
                            </td>
                            <td>
                            ${ Math.round((obtained_marks_sub3/total_marks) * 100)}%
                            </td>
                        </tr>`;


//final row
template = template + `<tr>
                            <td>
                                
                            </td>
                            <td>
                                <strong>${main_total}</strong>
                            </td>
                            <td>
                                <strong>${total_obtained_marks}</strong>
                            </td>
                            <td>
                                <strong>${ Math.round((total_obtained_marks/main_total) * 100)}%</strong>
                            </td>
                        </tr>`;

template = template + `</tbody></table><br>`;

document.write(template);