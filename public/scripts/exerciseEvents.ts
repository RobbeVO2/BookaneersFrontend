const hintBtn = document.getElementById('hint') as HTMLButtonElement;
const sentenceLbl = document.getElementById('sentence') as HTMLLabelElement;
let clickCount = 0;

hintBtn.addEventListener('click', () => {
  clickCount++;

  if (clickCount >= 1) {
    sentenceLbl.style.display = "block";
  }
})
