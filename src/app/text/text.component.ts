import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-text',
  standalone: true,
  imports: [],
  templateUrl: './text.component.html',
  styleUrl: './text.component.css'
})

export class TextComponent {
  route: ActivatedRoute = inject(ActivatedRoute)

  id: string | undefined = undefined;

  constructor() {
    this.id = String(this.route.snapshot.params['id']);
  }
}
