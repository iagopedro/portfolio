import { Component } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-about',
  imports: [MatChipsModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent {
  skills = [
    'Angular', 'TypeScript', 'JavaScript', 'HTML/CSS', 'SCSS',
    'Node.js', 'Python', 'Git', 'REST APIs', 'PostgreSQL',
    'Docker', 'RxJS', 'Angular Material'
  ];
}
