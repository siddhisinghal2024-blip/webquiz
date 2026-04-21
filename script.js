let x = 1;

function show() {
    document.getElementById("c").innerText = x;

    document.querySelectorAll("button")[0].disabled = (x == 10);
    document.querySelectorAll("button")[1].disabled = (x == 0);
}

function inc() {
    if (x < 10) x++;
    show();
}

function dec() {
    if (x > 0) x--;
    show();
}

show();