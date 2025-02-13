var hintBtn = document.getElementById('hint');
var sentenceLbl = document.getElementById('sentence');
var synonymsLbl = document.getElementById('synonyms');
var clickCount = 0;
hintBtn.addEventListener('click', function () {
    clickCount++;
    if (clickCount % 2 === 1) {
        sentenceLbl.style.display = "block";
    }
    else
        sentenceLbl.style.display = "none";
    if (clickCount % 2 === 0) {
        synonymsLbl.style.display = "block";
    }
    else
        synonymsLbl.style.display = "none";
});
