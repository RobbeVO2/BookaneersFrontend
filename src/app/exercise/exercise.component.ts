import {Component, OnInit} from '@angular/core';
import {Exercise, Stage} from '../../model/Exercise';
import {ScriptLoaderService} from '../../services/ScriptLoaderService';

@Component({
  selector: 'app-exercise',
  standalone: true,
  imports: [],
  templateUrl: './exercise.component.html',
  styleUrl: './exercise.component.scss',
})
export class ExerciseComponent implements OnInit {
  constructor(private scriptLoader: ScriptLoaderService) {}

  ngOnInit(): void {
    this.scriptLoader.loadScript('/scripts/exerciseEvents.js');
  }

  testExercise: Exercise = {
    word: [
      {
        character: 'p',
      },
      {
        character: 'a',
      },
      {
        character: 'a',
      },
      {
        character: 'r',
      },
      {
        character: 'd',
      }
    ],
    sentence: 'Loes rijdt graag op haar _',
    flowerStage: Stage.HEAD,
    guessedLetters: ['t', 's', 'e']
  }
}
