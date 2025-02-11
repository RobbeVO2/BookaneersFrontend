import {Component, OnInit} from '@angular/core';
import {Exercise, Stage} from '../../model/Exercise';
import {ScriptLoaderService} from '../../services/ScriptLoaderService';
import {NgForOf, NgIf, NgOptimizedImage} from '@angular/common';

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
  testExercise: Exercise | undefined = undefined;
  testFlowerImg : string | undefined = undefined;

  constructor(private scriptLoader: ScriptLoaderService) {
    this.testExercise = {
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
          found: true
        }
      ],
      sentence: 'Loes rijdt graag op haar _',
      flowerStage: Stage.HEAD,
      guessedLetters: ['t', 's', 'e', 'd']
    }

    this.testFlowerImg = "/flower/bloem_" + this.testExercise.flowerStage.toString() + ".png"
  }

  ngOnInit(): void {
    this.scriptLoader.loadScript('/scripts/exerciseEvents.js');
  }
}
