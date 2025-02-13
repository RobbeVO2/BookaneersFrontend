const hintBtn = document.getElementById('hint') as HTMLButtonElement;
const sentenceLbl = document.getElementById('sentence') as HTMLLabelElement;
const synonymsLbl = document.getElementById('synonyms') as HTMLLabelElement;
let clickCount = 0;

hintBtn.addEventListener('click', () => {
  clickCount++;

  if (clickCount % 2 === 1) {
    sentenceLbl.style.display = "block";
  } else sentenceLbl.style.display = "none";

  if (clickCount % 2 === 0) {
    synonymsLbl.style.display = "block";
  } else synonymsLbl.style.display = "none";
})
