let myInput = document.getElementById("input")
let addBtn = document.getElementById("btn1")
let deleteBtn = document.getElementById("delete")


addBtn.addEventListener("click", function() {
    let inputvalue = myInput.value;

    if (inputvalue.trim() === "") return;

    // create list item
    let li = document.createElement("li");
    li.textContent = inputvalue;

    // add to list
    list.appendChild(li);

    // clear input
    myInput.value = "";
});



deleteBtn.addEventListener("click", function() {
    if (list.lastChild) {
        list.removeChild(list.lastChild);
    }
});