/*let sum=0;
for(let i=0;i<1000;i++)
    {
        if(i%3==0 || i%5==0)
        {
            sum=sum+i;
        }
}
console.log(`The sum is: ${sum}`);*/
//
/*
//===========practical 2=========
function fibonacci() {
  let a = 0;
  let b = 1;
  let sum = 0;
  
  let next = a + b;
  while (next < 4000000) {
    if (next % 2 === 0) {
      sum += next;
    }
    a = b;
    b = next;
    next = a + b; 
  }
  
  return sum;
}

console.log(fibonacci());  
*/
/*
//++++++++Practical 3++++++++++
function isDivisible(num){
for(let i=1;i<=num;i++)
{
    if(num%i==0);
    return i;
}
}

function giver(){
    let numb=13195;
    let div=isDivisible(numb);

}
    */

//practical-4

function factorialBigInt(n) {
  let result = 1n;
  for (let i = 2n; i <= n; i++) {
    result *= i;
  }
  return result;
}
/*
const n = 100n;
const result100Factorial = factorialBigInt(n);
console.log(result100Factorial);
const sod = sumofdigitsBigInt(result100Factorial);
console.log(sod);
function sumofdigitsBigInt(num) {
let sum = 0;
let lasting = num;
while (num != 0) {
    num = num % 10;
    sum = sum + num;
    num = num / 10;
}
return sum;
}
console.log(`${sod}`);
*/
/*
let str="256"
console.log(`${str} ` + typeof(str))
let b=Number(str) 
console.log(`${b} ` + typeof(b))

*/


