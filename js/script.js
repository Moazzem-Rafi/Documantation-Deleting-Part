// documentation
let container = document.getElementById("container");
let review = document.getElementById("review");
let submitBtn = document.getElementById("submitBtn");

submitBtn.addEventListener("click", () => {
    let reviewInput = review.value;
    let paragraph = document.createElement("p");
    paragraph.innerText = reviewInput;
    container.appendChild(paragraph);
    review.value = '';
});


// delete review part
let deleteReview = document.getElementById("deleteReview");
let deleteInput = document.getElementById("deleteInput");
let deleteBtn = document.getElementById("deleteBtn");

deleteInput.addEventListener("keyup", () => {
    console.log(deleteInput.value);

    if (deleteInput.value == "Delete") {
    deleteBtn.removeAttribute("disabled");
    } 
    else {
    deleteBtn.setAttribute("disabled", true);
    }

    deleteBtn.addEventListener("click", () => {
        deleteReview.style.display = "none";
        deleteInput.value = "";
    });
});