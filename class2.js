// shopping
const button = document.querySelector("button");
const input = document.querySelector("input");
const list = document.querySelector("ul");


button.addEventListener("click",()=>{
    event.preventDefault();

    // get input value
    const inputVal= input.value;
    input.value = "";

    const listItem = document.createElement("li");
    const listText = document.createElement("span");
    const listBut =document.createElement("button");

    listItem.appendChild(listText);
    listText.textContent = inputVal;
    listItem.appendChild(listBut);
    listBut.textContent = "Delete";

// add it to the <ul>
list.appendChild(listItem);

// add function tonthe delete button
listBut.addEventListener("click", () =>{

});

inputfocus();



} )