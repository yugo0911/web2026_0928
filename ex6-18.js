var timer18;

function imgchange18() {

    document.getElementById("logo18").src = "./image/月.png";
    document.getElementById("logo18").alt = "月";

    clearTimeout(timer18);
    timer18 = setTimeout("imgback18()", 3000);
}

function imgback18() {

    document.getElementById("logo18").src = "./image/太陽.png";
    document.getElementById("logo18").alt = "太陽";

}
