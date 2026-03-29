let names = ["Vallery", "Peter", "John", "Divine", "Paul"];

console.log("Initial names");
console.log(names);

console.log("Modifying array");

// ADDING ELEMENTS AT THE END

names.push("Clovis");
console.log("Modified array");
console.log(names);


// ADDING AT THE END OF AN ARRAY
names.push("Daniel", "Jacob", "Joseph");
console.log(names);

// ADDING TO THE BEGINING OF AN ARRAY
names.unshift("Patrick");
console.log(names);

// REMOVING ITEMS FROM AN ARRAY

// REMOVING ELEMENTS FROM THE END
let lastName = names.pop();
console.log(lastName);

// writing code to pop all elements from array untill empty and print empty aray

for(let j = names.length -1; j >= 0; j--){
  names.pop();
}
console.log(names);

// REMOVING ELEMENTS FROM THE BEGINING 
names.shift()
console.log(names);