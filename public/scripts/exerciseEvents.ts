import { ApiService } from '../../src/services/ApiService'
import {HttpClient} from '@angular/common/http';

const hintBtn = document.getElementById('hint') as HTMLButtonElement;
const sentenceLbl = document.getElementById('sentence') as HTMLLabelElement;
const synonymsLbl = document.getElementById('synonyms') as HTMLLabelElement;
const wordLbl = document.getElementById('word') as HTMLLabelElement;
const ttsService = new ApiService(new HttpClient(null as any));
let clickCount = 0;

hintBtn.addEventListener('click', () => {
  clickCount++;

  if (clickCount % 3 === 2) {
    sentenceLbl.style.display = "block";
  } else sentenceLbl.style.display = "none";

  if (clickCount % 3 === 1) {
    synonymsLbl.style.display = "block";
  } else synonymsLbl.style.display = "none";

  if (clickCount % 3 === 0) {
    ttsService.playSpeech(wordLbl.innerText)
  }
})
