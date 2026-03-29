let names = ["Vallery", "Peter", "John", "Divine", "Paul"];

let numbers = [1, 2, 3, 4];
let isAdmin = [true, false];

let temperature = [1.5, 1.48, 1.67, 2.90];

console.log(names);

console.log(`First item: ${names[0]}`);

for(const name of names){
  console.log(`My name is ${name}`);
}

for(let i = 0; i < names.length; i++){
  console.log(`${i+1} = ${names[i]}`);
}