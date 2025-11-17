var search = document.querySelector("input");
var card = document.querySelectorAll(".card");

search.addEventListener("input",event => {
    var value = event.target.value.toLowerCase(); // Corrected: Get input value and convert to lowercase
    for (var i = 0; i < card.length; i++) {
        var hello = card[i].querySelectorAll('.header');

        var found = false;
        hello.forEach(start => {
            if (start.textContent.toLowerCase().indexOf(value) > -1) { 
                found = true;
            }

        })
        if (found) {
            card[i].style.display = ""; // Corrected: Set display to default (show)
        } else {
            card[i].style.display = "none"; // Corrected: Hide card if not found
        }
    }
});
