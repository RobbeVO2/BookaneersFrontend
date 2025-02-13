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
}
