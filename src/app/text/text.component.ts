import {Component, inject, Input} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';

@Component({
  selector: 'app-text',
  standalone: true,
  imports: [
    RouterLink
  ],
  templateUrl: './text.component.html',
  styleUrl: './text.component.css'
})

export class TextComponent {
  route: ActivatedRoute = inject(ActivatedRoute)

  id: string | undefined = undefined;
  @Input() testExerciseId: string = "a1b2c3d4-e5f6-7890-1234-567890abcdef"

  constructor() {
    this.id = String(this.route.snapshot.params['id']);
  }
}
