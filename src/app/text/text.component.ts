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
  styleUrls: ['./text.component.scss', '../app.component.scss']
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
        this.selectedWord = selectedText.replace(".", "").replace("?", "").replace("!", "").replace(";", "").replace(",", "").replace(":", "").replace("\"", "");
      } else {
        this.selectedWord = null;
      }
    }
  }

  selectDifficultWord(): void {
    const content = this.textData?.content;
    if (content) {
      let difficultWords = content.split(/\s+/).filter(word => word.replace(".", "").replace("?", "").replace("!", "").replace(";", "").replace(",", "").replace(":", "").replace("\"", "").length >= 5);
      if (difficultWords.length > 0) {
        this.selectedWord = difficultWords[Math.floor(Math.random() * difficultWords.length)];
        this.selectedWord = this.selectedWord.replace(".", "").replace("?", "").replace("!", "").replace(";", "").replace(",", "").replace(":", "").replace("\"", "");
      }
    }
  }


  createExercise(): void {
    if (this.selectedWord && this.id) {
      this.isLoading = true;
      this.apiService.createExerciseFromWord(this.selectedWord, this.id).subscribe({
        next: (response) => {
          this.router.navigate([`/text/${this.id}/exercise/${response.id}`])
            .catch((err : Error) => alert('Navigation Error:' + err.message));
        },
        error: (err : Error) => alert('Navigation Error:' + err.message),
      });
    }
  }
}
