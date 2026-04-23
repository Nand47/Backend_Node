
let fruits = ["apple" ,"banana" ," grape"];
console.log(fruits[0]);
console.log(fruits[2]);

fruits.push("kiwi");
console.log(fruits);

fruits.unshift("mango");

//let removedLast = fruits.pop();

//let removeFirst = fruits.shift();

//let indexofOranges = fruits.indexOf("oranges");

//for(let i = 0; i< fruits.length; i++){
  //  console.log(fruits[i]);

    //let citrus = fruits.slice(1,3);
    //console.log(citrus);

    let remove = fruits.splice(1,2,"pear", "melon");
    let moreFruits = ["grapeFruit", "pineapple"];
    let allFruits = fruits.concat(moreFruits);
    console.log(allFruits);


