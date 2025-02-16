var zinBtn = document.getElementById('zin');
var synoniemenBtn = document.getElementById('synoniemen');
var sentenceLbl = document.getElementById('sentence');
var synonymsLbl = document.getElementById('synonyms');
zinBtn.addEventListener('click', function () {
    sentenceLbl.style.display = "block";
    synonymsLbl.style.display = "none";
});
synoniemenBtn.addEventListener('click', function () {
    synonymsLbl.style.display = "block";
    sentenceLbl.style.display = "none";
});
