import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { processData } from './DataProcessorService';
import {Exercise} from '../model/Exercise';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getExerciseById(id: string) {
    return processData(this.http.get<Exercise>(`${this.baseUrl}/api/exercises/${id}`))
  }

  getSpeech(text: string) {
    return processData(this.http.get<Blob>(`${this.baseUrl}/api/tts?text=${text}`));
  }

  playSpeech(text: string) {
    this.getSpeech(text).subscribe(state => {
      if (state.isLoading) return;
      if (state.error != null || state.error != '') alert(state.error);
      const audioUrl = URL.createObjectURL(state.data);
      const audio = new Audio(audioUrl);
      audio.play();
    });
  }
}
