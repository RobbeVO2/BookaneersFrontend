import { Component } from '@angular/core';
import { ThemeService } from '../../services/theme.service'
import {NgForOf} from '@angular/common';
import {Router} from '@angular/router';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    NgForOf
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent {
  themes = ["boys", "neutral", "girls"];

  constructor(private themeService: ThemeService, private router: Router) {
  }

  setTheme(theme: string) {
    this.themeService.setTheme(theme);
    this.router.navigate(['/'])
  }
}
