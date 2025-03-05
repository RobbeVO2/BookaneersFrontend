import {Component, OnInit} from '@angular/core';
import {Exercise} from '../../model/Exercise';
import {ApiService} from '../../services/ApiService';
import {FormsModule} from '@angular/forms';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [
    FormsModule,
    NgIf
  ],
  templateUrl: './admin-panel.component.html',
  styleUrl: './admin-panel.component.scss'
})
export class AdminPanelComponent {
  error: string = "";
  isLoading: boolean = false;
  exercises: Exercise[] = [];
  word: string = "";

  constructor(private apiService: ApiService) {}

  searchExercises() {
    if (this.word != "") {
      this.apiService.getExercisesByWord(this.word).subscribe((state) => {
        this.error = state.error;
        this.isLoading = state.isLoading;

        if (!this.isLoading && this.error == "") {
          this.exercises = Array.isArray(state.data) ? state.data : [];
        }
      })
    }
  }
}
