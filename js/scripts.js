function darkmode() {
    var ps = document.getElementsByTagName("P");
    ps.style.color = "white";
    document.body.style.background = "darkgray";
}

function registration() {
    var hideDiv = document.getElementById("registration");
    hideDiv.style.display = "none";
    var showDiv = document.getElementById("thanks");
    showDiv.style.display = "block";
    event.preventDefault();
    this.rest;
}

