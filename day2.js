/*JSON*/
/*
const myObject={
    "name":"Alice",
    "age":25,
    "isStudent":true,
    "hobbies":["reading","coding"],
    "address":{
        "city":"New York",
        "zipCode":"10001"

    }
}
console.log(`Name: ${myObject.name}`);
console.log(`Name: ${myObject.hobbies[0]}`);
console.log(`Name: ${myObject.address.zipCode}`);
console.log(`Name: ${myObject.address.city}`);
*/
/* my code(beginner level)
let arr = [];
for(let i=0;i<100;i++)
{
arr[i]=i+1;
}
console.log(arr);
for(let i=0;i<100;i++)
{
    arr[i]=arr[i]*3;
}
console.log(arr);
let w=[];
for(let i=0;i<100;i++)
if(arr[i]%5==0)
{
   w[i]=arr[i];
}
console.log(w)
*/

 //Sir's code
 /*
for(i=1;i<=100;i++)a.push(i)
 let  a=[2,3,4,5,6,]
[3,6,8,9].reduce((a,x)=>a+x)
function abc(x){return x*3}
*/

/*
const b=[];
let i;
for (i=1;i<=10;i++)b.push(i);
console.log(b.map(x=>x*3).filter(x=>x%5==0).reduce((a,x)=>a+x));
*/


const user=[
    {name:'Alice',age:25},
    {name:'Bob',age:30},
    {name:'Charlie',age:25}
];

let avg = user.reduce((accumaltor, val) =>{
    return accumaltor + val.age;
}, 0);
avg=avg/user.length;
console.log(avg);