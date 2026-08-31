
let person ={
    name: "loop",
    age: 24
};

console.log (person);

let firstName = "up";
let middleName = "mid";
let lastName = "down";

console.log(firstName, middleName, lastName)


let interestRate = 0.3;
interestRate = 1;
console.log(interestRate)



let selectedColors = ['red', 'blue'];
selectedColors[2] = 2,
console.log(selectedColors.length)


// performing a function
function meeting(name, lastName){
console.log('Hello ' + name + '' + lastName)
}
// Calculating a value
function square(number){
  return number*number;
}

console.log(square (2));




const fetchPromise = fetch(
  "https://anurella.github.io/json/planets.json",
);

fetchPromise.then((response) => {
  const jsonPromise = response.json();
  console.log(jsonPromise);

  jsonPromise.then((data) => { 
    console.log(data.length);
  });
});

console.log("I will log before the data is fetched");




