
/* ===================================== */
/* BANNER FUNCTIONS */
/* ===================================== */

function addItem(){

    let input = document.getElementById("itemInput");

    if(input.value.trim() === ""){
        return;
    }

    let li = document.createElement("li");

    li.textContent = input.value;

    document.getElementById("exploreList")
    .appendChild(li);

    input.value = "";
}


/* TOGGLE FONT */

let fontChanged = false;

function changeFont(){

    let list = document.getElementById("exploreList");

    if(!fontChanged){

        list.style.fontFamily = "Courier New";

        fontChanged = true;

    } else {

        list.style.fontFamily = "Arial, sans-serif";

        fontChanged = false;
    }
}


/* TOGGLE BOLD */

let boldChanged = false;

function makeBold(){

    let list = document.getElementById("exploreList");

    if(!boldChanged){

        list.style.fontWeight = "bold";

        boldChanged = true;

    } else {

        list.style.fontWeight = "normal";

        boldChanged = false;
    }
}


/* ===================================== */
/* BIBLE VERSE FUNCTIONS */
/* ===================================== */

let darkTheme = false;

function changeTheme(){

    let card = document.getElementById("verseCard");

    let title = document.getElementById("verseTitle");

    let verse = document.getElementById("verseText");

    if(!darkTheme){

        card.style.background = "#0f172a";

        card.style.border = "4px solid #38bdf8";

        title.style.color = "#38bdf8";

        verse.style.color = "white";

        darkTheme = true;

    } else {

        card.style.background = "white";

        card.style.border = "4px solid gold";

        title.style.color = "#7c2d12";

        verse.style.color = "#444";

        darkTheme = false;
    }
}


/* CHANGE DESIGN */

let designChanged = false;

function changeDesign(){

    let card = document.getElementById("verseCard");

    let title = document.getElementById("verseTitle");

    let verse = document.getElementById("verseText");

    let cross = document.getElementById("crossSymbol");

    if(!designChanged){

        card.style.borderRadius = "0px";

        card.style.background = "#fef9c3";

        card.style.border = "6px double #92400e";

        title.style.fontFamily = "Times New Roman";

        title.style.color = "#92400e";

        verse.style.fontFamily = "Georgia";

        verse.style.color = "#78350f";

        cross.innerHTML = "☩";

        cross.style.color = "#92400e";

        designChanged = true;

    } else {

        card.style.borderRadius = "20px";

        card.style.background = "white";

        card.style.border = "4px solid gold";

        title.style.fontFamily = "Arial";

        title.style.color = "#7c2d12";

        verse.style.fontFamily = "Arial";

        verse.style.color = "#444";

        cross.innerHTML = "✝";

        cross.style.color = "goldenrod";

        designChanged = false;
    }
}


/* ===================================== */
/* PASSWORD VALIDATION */
/* ===================================== */

document.getElementById("registerForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    let password =
    document.getElementById("password").value;

    let message =
    document.getElementById("message");

    let hasUppercase = /[A-Z]/.test(password);

    let hasLowercase = /[a-z]/.test(password);

    let hasSpecial =
    /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if(password.length < 8){

        message.innerHTML =
        "Password must be at least 8 characters.";

        message.style.color = "red";
    }

    else if(!hasUppercase || !hasLowercase){

        message.innerHTML =
        "Password must contain uppercase and lowercase letters.";

        message.style.color = "red";
    }

    else if(!hasSpecial){

        message.innerHTML =
        "Password must contain a special character.";

        message.style.color = "red";
    }

    else{

        message.innerHTML =
        "Registration Successful!";

        message.style.color = "green";
    }

});


/* ===================================== */
/* INVENTORY SYSTEM */
/* ===================================== */

function addInventory(){

    let product =
    document.getElementById("productName").value;

    let qty =
    document.getElementById("productQty").value;

    if(product === "" || qty === ""){
        return;
    }

    let table =
    document.getElementById("inventoryTable");

    let row = table.insertRow();

    let cell1 = row.insertCell(0);

    let cell2 = row.insertCell(1);

    cell1.innerHTML = product;

    cell2.innerHTML = qty;

    cell2.setAttribute(
        "ondblclick",
        "editQuantity(this)"
    );

    document.getElementById("productName").value = "";

    document.getElementById("productQty").value = "";
}


/* EDIT QUANTITY */

function editQuantity(cell){

    let currentQty = cell.innerHTML;

    let newQty =
    prompt("Enter new quantity:", currentQty);

    if(newQty !== null){

        cell.innerHTML = newQty;
    }
}