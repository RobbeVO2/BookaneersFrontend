const zinBtn = document.getElementById('zin') as HTMLButtonElement;
const synoniemenBtn = document.getElementById('synoniemen') as HTMLButtonElement;
const sentenceLbl = document.getElementById('sentence') as HTMLLabelElement;
const synonymsLbl = document.getElementById('synonyms') as HTMLLabelElement;

zinBtn.addEventListener('click', () => {
  sentenceLbl.style.display = "block";
  synonymsLbl.style.display = "none";
})

synoniemenBtn.addEventListener('click', () => {
  synonymsLbl.style.display = "block";
  sentenceLbl.style.display = "none";
})
