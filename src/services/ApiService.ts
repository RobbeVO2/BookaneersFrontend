import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { processData } from './DataProcessorService';
import {Exercise} from '../model/Exercise';
<<<<<<< HEAD
import {Observable} from 'rxjs';
=======
>>>>>>> main

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getExerciseById(id: string) {
    return processData(this.http.get<Exercise>(`${this.baseUrl}/api/exercises/${id}`))
  }

  getSpeech(text: string | null) {
    if (text != null) {
      return processData(this.http.get(`${this.baseUrl}/api/tts?text=${text}`, { responseType: 'blob' }));
    }
    return null;
  }

  playSpeech(text: string | null) {
    if (text != null) {
      this.getSpeech(text)!.subscribe(state => {
        if (state.isLoading) return;
        if (state.data == null && (state.error != null || state.error != '')) alert(state.error);
        const audioUrl = URL.createObjectURL(state.data);
        const audio = new Audio(audioUrl);
        audio.play();
      });
    }
  }
<<<<<<< HEAD
  getTextById(id: string) {
    return processData(this.http.get<Text>(`${this.baseUrl}/api/texts/${id}`));
  }

  createExerciseFromWord(word: string, textId: string): Observable<{ id: string }> {
    const requestBody = { word, textId };
    return this.http.post<{ id: string }>(`${this.baseUrl}/api/exercises/create`, requestBody);
  }

=======
>>>>>>> main
}
