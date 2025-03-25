import {Component, OnInit} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ApiService} from '../../../services/ApiService';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {NgForOf, NgIf} from '@angular/common';
import {GamePlayerStats} from '../../../model/GamePlayerStats';
import {ChartData, ChartOptions} from 'chart.js/auto';
import {BaseChartDirective} from 'ng2-charts';

@Component({
  selector: 'app-game-stats',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    FormsModule,
    RouterLink,
    NgIf,
    BaseChartDirective,
    NgForOf
  ],
  templateUrl: './game-stats.component.html',
  styleUrls: ['./game-stats.component.scss', "../../app.component.scss"]
})
export class GameStatsComponent implements OnInit {
  id: string = "";
  error: string = "";
  gameStats: GamePlayerStats[] = [];
  isLoading = false;
  chartsData: { playerNr: number; charts: { word: string; data: ChartData<'doughnut'> }[] }[] = [];

  constructor(private apiService: ApiService, private activeRoute: ActivatedRoute) {}

  ngOnInit() {
    this.id = String(this.activeRoute.snapshot.params['id']);
    this.searchExercises();
  }

  searchExercises() {
    this.apiService.getGameStats(this.id).subscribe({
      next: (state) => {
        this.isLoading = state.isLoading;
        if (!state.isLoading && state.content) {
          this.gameStats = Array.isArray(state.content) ? state.content : [];
          this.generateChartData();
        } else if (state.error) {
          this.error = state.error;
        }
      },
      error: (err) => {
        console.error('Error fetching game:', err)
        alert(err)
      },
    });
  }

  generateChartData(): void {
    if (this.gameStats.length > 0) {
      const groupedCharts: { [key: number]: { word: string; data: ChartData<'doughnut'> }[] } = {};

      this.gameStats.forEach((gamePlayerStats) => {
        if (Array.isArray(gamePlayerStats?.exercisePlayerStats) && gamePlayerStats.exercisePlayerStats.length > 0) {
          const playerNr = gamePlayerStats.playerNr;

          if (!groupedCharts[playerNr]) {
            groupedCharts[playerNr] = [];
          }

          gamePlayerStats.exercisePlayerStats.forEach((exercise) => {
            groupedCharts[playerNr].push({
              word: exercise.word,
              data: {
                labels: ['Correct Guesses', 'Incorrect Guesses'],
                datasets: [
                  {
                    data: [exercise.correctGuesses, exercise.turns - exercise.correctGuesses],
                    backgroundColor: ['#36A2EB', '#FF6384'],
                  },
                ],
              },
            });
          });
        } else {
          console.warn('ExercisePlayerStats is missing or not an array:', gamePlayerStats);
        }
      });

      this.chartsData = Object.entries(groupedCharts).map(([playerNr, charts]) => ({
        playerNr: Number(playerNr),
        charts,
      }));

      console.log('Grouped chartsData:', this.chartsData);
    }
  }




  chartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' }
    }
  };
  protected readonly Object = Object;
}
