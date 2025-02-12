import {Component, OnInit} from '@angular/core';
import {Exercise, Stage} from '../../model/Exercise';
import {ScriptLoaderService} from '../../services/ScriptLoaderService';
import {NgForOf, NgIf, NgOptimizedImage} from '@angular/common';
import {ApiService} from '../../services/ApiService';
import {observable, Observable} from 'rxjs';

@Component({
  selector: 'app-exercise',
  standalone: true,
  imports: [
    NgOptimizedImage,
    NgForOf,
    NgIf
  ],
  templateUrl: './exercise.component.html',
  styleUrl: './exercise.component.scss',
})

export class ExerciseComponent implements OnInit {
  isLoading = true;
  error = '';
  testExercise: Exercise | undefined = undefined;
  testFlowerImg : string | undefined = undefined;

  constructor(private scriptLoader: ScriptLoaderService, private apiService: ApiService) {}

  ngOnInit(): void {
    let sampleResult = this.apiService.getSampleExercise();

    sampleResult.subscribe((state) => {
      this.isLoading = state.isLoading;
      this.testExercise = state.data;
      this.error = state.error;

      if (this.testExercise && !this.isLoading) this.testFlowerImg = "/flower/bloem_" + this.testExercise.flowerStage.toString() + ".png"
    });

    this.scriptLoader.loadScript('/scripts/exerciseEvents.js');
  }
}
