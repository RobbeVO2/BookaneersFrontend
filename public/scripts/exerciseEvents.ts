const hintBtn = document.getElementById('hint') as HTMLButtonElement;
const sentenceLbl = document.getElementById('sentence') as HTMLLabelElement;

hintBtn.addEventListener('click', () => {
  sentenceLbl.style.display = "block";
})

