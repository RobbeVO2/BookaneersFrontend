import {Component} from '@angular/core';
import {ExerciseStats} from '../../model/Exercise';
import {ApiService} from '../../services/ApiService';
import {FormsModule} from '@angular/forms';
import {NgIf} from '@angular/common';
import {ChartData, ChartOptions} from 'chart.js/auto';
import {BaseChartDirective} from 'ng2-charts';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [
    FormsModule,
    NgIf,
    BaseChartDirective,
  ],
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.scss', "../app.component.scss"]
})
export class AdminPanelComponent {
  error: string = "";
  isLoading: boolean = false;
  exercises: ExerciseStats[] = [];
  word: string = "";
  wrongGuessesPercentage: { [key: number]: number } = {};
  wordFoundPercentage: number = 0;

  wrongGuessesChartData: ChartData<'bar'> = { labels: [], datasets: [] };
  wordFoundChartData: ChartData<'doughnut'> = { labels: [], datasets: [] };
  wordFoundChartOptions: ChartOptions = {}

  constructor(private apiService: ApiService) {}

  searchExercises() {
    if (this.word !== "") {
      this.apiService.getExercisesByWord(this.word).subscribe((state) => {
        this.error = state.error;
        this.isLoading = state.isLoading;

        if (!this.isLoading && this.error === "") {
          this.exercises = Array.isArray(state.content) ? state.content : [];
          this.calculateWrongGuessesPercentage();
          this.calculateWordFoundPercentage();
          this.updateChartData();
        }
      });
    }
  }

  calculateWrongGuessesPercentage() {
    const wrongGuessesCount: { [wrongGuesses: number]: number } = {};

    this.exercises.forEach(exercise => {
      const wrongGuesses = exercise.wrongGuesses;
      wrongGuessesCount[wrongGuesses] = (wrongGuessesCount[wrongGuesses] || 0) + 1;
    });

    const totalExercises = this.exercises.length;

    for (const wrongGuesses in wrongGuessesCount) {
      const count = wrongGuessesCount[wrongGuesses];
      this.wrongGuessesPercentage[wrongGuesses] = parseFloat(((count / totalExercises) * 100).toFixed(2));
    }
  }

  calculateWordFoundPercentage() {
    const successfulExercises = this.exercises.filter(exercise => exercise.isWordGuessed).length;
    this.wordFoundPercentage = parseFloat(((successfulExercises / this.exercises.length) * 100).toFixed(2));
  }

  updateChartData() {
    this.wrongGuessesChartData = {
      labels: Object.keys(this.wrongGuessesPercentage).map(key => `Foute gokken: ${key}`),
      datasets: [
        {
          label: 'Percentage',
          data: Object.values(this.wrongGuessesPercentage),
          backgroundColor: 'rgba(54, 162, 235)',
          borderColor: 'rgba(54, 162, 235)',
          borderWidth: 1
        }
      ]
    };

    this.wordFoundChartData = {
      labels: ['Gevonden', 'Niet gevonden'],
      datasets: [
        {
          label: 'Percentage',
          data: [this.wordFoundPercentage, 100 - this.wordFoundPercentage],
          backgroundColor: ['rgba(75, 192, 192)', 'rgba(255, 99, 132)'],
          borderColor: ['rgba(75, 192, 192)', 'rgba(255, 99, 132)'],
          borderWidth: 1
        }
      ]
    };

    this.wordFoundChartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      aspectRatio: 2,
      layout: {
        padding: 10
      }
    };
  }

  protected readonly Object = Object;
}
