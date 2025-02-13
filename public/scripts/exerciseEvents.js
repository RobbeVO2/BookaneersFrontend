var hintBtn = document.getElementById('hint');
var sentenceLbl = document.getElementById('sentence');
var clickCount = 0;
hintBtn.addEventListener('click', function () {
    clickCount++;
    if (clickCount >= 1) {
        sentenceLbl.style.display = "block";
    }
});
