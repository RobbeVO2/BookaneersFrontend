"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ApiService_1 = require("../../src/services/ApiService");
var http_1 = require("@angular/common/http");
var hintBtn = document.getElementById('hint');
var sentenceLbl = document.getElementById('sentence');
var synonymsLbl = document.getElementById('synonyms');
var wordLbl = document.getElementById('word');
var ttsService = new ApiService_1.ApiService(new http_1.HttpClient(null));
var clickCount = 0;
hintBtn.addEventListener('click', function () {
    clickCount++;
    if (clickCount % 3 === 2) {
        sentenceLbl.style.display = "block";
    }
    else
        sentenceLbl.style.display = "none";
    if (clickCount % 3 === 1) {
        synonymsLbl.style.display = "block";
    }
    else
        synonymsLbl.style.display = "none";
    if (clickCount % 3 === 0) {
        ttsService.playSpeech(wordLbl.innerText);
    }
});
