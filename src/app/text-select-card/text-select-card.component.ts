import {Component, Input} from '@angular/core';
import {Text} from '../../model/Text';

@Component({
  selector: 'app-game-select-card',
  imports: [],
  templateUrl: './text-select-card.component.html',
  standalone: true,
  styleUrls: ['./text-select-card.component.scss', '../app.component.scss']
})
export class TextSelectCardComponent {
  @Input() text!: Text;
}
