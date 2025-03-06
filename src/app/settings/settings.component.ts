import {Component, OnInit} from '@angular/core';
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
export class SettingsComponent implements OnInit {
  themes = ["boys", "neutral", "girls"];

  constructor(private themeService: ThemeService, private router: Router) {}

  ngOnInit() {
    this.themeService.init();
  }

  setTheme(theme: string) {
    this.themeService.setTheme(theme);
    this.router.navigate(['/'])
  }

  protected readonly themeLabels = themeLabels;
}

const themeLabels: Record<string, string> = {
  boys: "jongens",
  neutral: "neutraal",
  girls: "meisjes"
};
