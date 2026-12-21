function year711() {
    var year = document.getElementById('year711').value;

    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
        alert(year + '年は閏年です。');
    } else {
        alert(year + '年は平年です。');
    }
}
