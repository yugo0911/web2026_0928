function bmi() {
    var h = Number(document.getElementById('height').value) / 100;
    var w = Number(document.getElementById('weight').value);
    alert(w / (h * h));
}
