function bmi710() {
    var h = document.getElementById('height710').value;
    var w = document.getElementById('weight710').value;
    var bmi = w / ((h / 100) * (h / 100));

    if (bmi < 18.5) {
        alert('BMIは' + bmi + 'です。低体重です。');
    } else {
        if (bmi < 25) {
            alert('BMIは' + bmi + 'です。普通です。');
        } else {
            alert('BMIは' + bmi + 'です。肥満です。');
        }
    }
}
