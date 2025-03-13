import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Text} from '../../model/Text';
import {RouterLink} from '@angular/router';
import {NgIf} from '@angular/common';
import {Account, UserRole} from '../../model/Account';

@Component({
  selector: 'app-text-select-card',
  imports: [RouterLink, NgIf],
  templateUrl: './text-select-card.component.html',
  standalone: true,
  styleUrls: ['./text-select-card.component.scss', '../app.component.scss']
})
export class TextSelectCardComponent {
  @Input() text!: Text;
  @Input() account: Account | null = null;
  @Output() deleteRequested = new EventEmitter<Text>(); // Notify parent
  deletingText = false;

  toggleDeleteText() {
    this.deletingText = !this.deletingText;
    if (this.deletingText) {
      this.deleteRequested.emit(this.text);
    }
  }

  protected readonly UserRole = UserRole;
}
