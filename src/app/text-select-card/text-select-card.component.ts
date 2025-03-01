import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Text } from '../../model/Text';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { ApiService } from '../../services/ApiService';

@Component({
  selector: 'app-text-select-card',
  imports: [RouterLink, NgIf],
  templateUrl: './text-select-card.component.html',
  standalone: true,
  styleUrls: ['./text-select-card.component.scss', '../app.component.scss']
})
export class TextSelectCardComponent {
  @Input() text!: Text;
  @Input() isAdmin: boolean | null = null;
  @Output() deleteRequested = new EventEmitter<Text>(); // Notify parent
  deletingText = false;

  toggleDeleteText() {
    this.deletingText = !this.deletingText;
    if (this.deletingText) {
      this.deleteRequested.emit(this.text);
    }
  }
}
