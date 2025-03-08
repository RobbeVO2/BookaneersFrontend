import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {processData} from './DataProcessorService';
import {Exercise} from '../model/Exercise';
import {Observable} from 'rxjs';
import {Game} from '../model/Game';
import {Text, TextData} from '../model/Text';
import {Account, UserRole} from '../model/Account';
import {GamePlayerStats} from '../model/GamePlayerStats';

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

  getGameById(id: string) {
    return processData(this.http.get<Game>(`${this.baseUrl}/api/games/${id}`));
  }

  createExerciseFromWord(word: string, gameId: string): Observable<{ id: string }> {
    const requestBody = { word, gameId };
    return this.http.post<{ id: string }>(`${this.baseUrl}/api/exercises/create`, requestBody);
  }

  guessLetter(exerciseId: string, letter: string) {
    return this.http.post<Exercise>(`http://localhost:8080/api/exercises/${exerciseId}/guess?letter=${letter}`, {});
  }

  getTexts() {
    return processData(this.http.get<Text[]>(`${this.baseUrl}/api/texts`));
  }

  createGame(textId: string, gameType: string, playerCount: number | null): Observable<{ id: string }> {
    const requestBody = { textId, gameType, playerCount };
    return this.http.post<{ id: string }>(`${this.baseUrl}/api/games`, requestBody);
  }

  joinGame(code: string): Observable<{ id: string }> {
    return this.http.put<{ id: string }>(`${this.baseUrl}/api/games/join/${code}`, null);
  }

  updateFlowerStage(exerciseId: string): Observable<Exercise> {
    return this.http.put<Exercise>(`${this.baseUrl}/api/exercises/${exerciseId}/flowerStage`, null);
  }

  getAccount(name: string, password: string) {
    return processData(this.http.get<Account>(`${this.baseUrl}/api/accounts/${name}?password=${password}`));
  }

  registerAccount(name: string, password: string, role: UserRole) {
    return processData(this.http.put<Account>(`${this.baseUrl}/api/accounts`, {
      name,
      password,
      role,
    }));
  }

  checkSession() {
    return this.http.get<string>(`${this.baseUrl}/api/sessions`);
  }

  restorePassword(name: string, password: string) {
    return processData(this.http.put<Account>(`${this.baseUrl}/api/accounts/${name}`, password));
  }

  createText(title: string, content: string) {
    return this.http.post(`${this.baseUrl}/api/texts`, { title, content }, {
      responseType: 'text'
    });
  }

  editText(id: string, title: string, content: string) {
    return this.http.put(`${this.baseUrl}/api/texts/${id}`, { title, content }, {
      responseType: 'text'
    });
  }

  getText(id: string) {
    return processData(this.http.get<TextData>(`${this.baseUrl}/api/texts/${id}`))
  }

  deleteText(id: string) {
    return this.http.delete(`${this.baseUrl}/api/texts/${id}`, {
      responseType: 'text'
    });
  }

  getExercisesByWord(word: string) {
    return processData(this.http.get<Exercise[]>(`${this.baseUrl}/api/exercises/search?word=${word}`));
  }

  endExercise(id: string, isWordGuessed: boolean) {
    return this.http.put(`${this.baseUrl}/api/exercises/end/${id}`, isWordGuessed);
  }

  updateGameScore(gameId: string | null, wordGuessed: boolean) {
    return this.http.put(`${this.baseUrl}/api/games/${gameId}/update-score`, wordGuessed);
  }

  getGameByCode(code: string) {
    return processData(this.http.get<GamePlayerStats[]>(`${this.baseUrl}/api/games?code=${code}`));
  }
}
