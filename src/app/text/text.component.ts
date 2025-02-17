import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/ApiService';
import { Text } from '../../model/Text';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-text',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './text.component.html',
  styleUrl: './text.component.css'
})
export class TextComponent implements OnInit {
  private route: ActivatedRoute = inject(ActivatedRoute);
  private apiService: ApiService = inject(ApiService);
  private router: Router = inject(Router);

  id: string | null = null;
  textData: Text | null = null;
  selectedWord: string | null = null;
  isLoading: boolean = false;
  error: string | null = null;

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');

    if (this.id) {
      this.apiService.getTextById(this.id).subscribe({
        next: (state) => {
          this.isLoading = state.isLoading;
          if (!state.isLoading && state.data) {
            this.textData = state.data;
          } else if (state.error) {
            this.error = state.error;
          }
        },
        error: (err) => console.error('Error fetching text:', err),
      });
    }
  }

  selectWord(): void {
    const selection = window.getSelection();
    if (selection) {
      const selectedText = selection.toString().trim();

      if (selectedText.split(/\s+/).length === 1) {
        this.selectedWord = selectedText;
      } else {
        this.selectedWord = null;
      }
    }
  }


  createExercise(): void {
    if (this.selectedWord && this.id) {
      this.apiService.createExerciseFromWord(this.selectedWord, this.id).subscribe({
        next: (response) => {
          console.log('Exercise created successfully!', response);
          this.router.navigate([`/text/${this.id}/exercise/${response.id}`])
            .catch(err => console.error('Navigation Error:', err));
        },
        error: (err) => console.error('Error creating exercise:', err),
      });
    }
  }
}
