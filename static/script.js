text = document.getElementById("content");
btn = document.getElementById("btn_add");

function notEmpty() {
    if (text.value.trim() === "") {
        alert("Task Field Cannot Be Empty");
        text.value = "";
        text.focus();
        return false;
    }
    return true;
}

const myForm = document.getElementById("myForm");
myForm.addEventListener("submit", function (e) {
    if (!notEmpty()) {
        e.preventDefault();
    }
});
