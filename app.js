//************DAY-1**********/
/*const cowsay = require("cowsay");
console.log(cowsay.say({text:"I'm a moooodule",
    e: "OO",
    T: "U"
}));
*/

//Practical-2
function fibonacci() {
  let a = 0;
  let b = 1;
  let next = a + b;
  let sum = 0;
  while (next <= 400) {
    if (next % 2 == 0) {
      sum = sum + next;
    }
    a = b;
    b = next;
  }
  return sum;
}
fibonacci();