/*
//two ways of printing
const a=5;
console.log("The value of a is "+a);
console.log(`The value of a is also  ${a}`);

//Defining Function
function greet(name, age){
    let message=`Hello,${name}! and your age is ${age}`;
    return message;
}
const greeting = greet("Alice",18);
console.log(greeting);

//Loops
let counter=0;
while(counter<3){
    console.log(`Loop iteration: ${counter}`);
    counter= counter +1;
}
console.log("While Loop finished");


//ARRAYS
const fruits=["Apple","Mango","Strawberry","Cherry"];
for(let i=0;i< fruits.length;i++){
    let fruit = fruits[i]
    console.log(`Fruits at index${i} is ${fruit}`);
}

//CONDITIONALS

let temperature=25;
if(temperature>30)
{
    console.log("Its hot day!");
}
else if(temperature>20)
    console.log("It normal day!");
else{
    console.log("its chill day");
}

*/

//call the 2 parameters

function calArea(length ,width=1){
    return length * width;
}

//call the function with two parameters.
const recArea= calArea(10,5);
console.log(`Area: ${recArea}`);

// A MORE COMPLEX FUNCTION DEFINITION:An anonymous function assigned to a const
const sum =getsum(15,20);
console.log(`The sum is: ${sum}`);

//Arrow function

const multiply= (x,y) => x*y;
console.log(`product is: ${multiply(5,6)}`);