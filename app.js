let text = document.getElementById("text");

document.getElementById("upper").addEventListener("click", function () {
    text.value = text.value.toUpperCase();
});

document.getElementById("lower").addEventListener("click", function () {
    text.value = text.value.toLowerCase();
});

document.getElementById("copy").addEventListener("click", function () {
    navigator.clipboard.writeText(text.value);
    alert("Text copied!");
});

document.getElementById("preview").addEventListener("click", function () {

    let para = text.value;

    let charactersWithSpace = para.length;
    let charactersWithoutSpace = para.replaceAll(" ", "").length;
    let words = para.trim().split(" ").length;

    document.getElementById("heading").innerText = "Preview";

    document.getElementById("count").innerHTML =
        "Character Count with spaces: " + charactersWithSpace + "<br>" +
        "Character Count without spaces: " + charactersWithoutSpace + "<br>" +
        "Word Count: " + words;
});

