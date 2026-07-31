import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

interface ContactLink {
  label: string;
  icon: string;
  url: string;
}

@Component({
  selector: 'app-contact',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent {
  contactLinks: ContactLink[] = [
    {
      label: 'GitHub',
      icon: 'code',
      url: 'https://github.com/usuario'
    },
    {
      label: 'LinkedIn',
      icon: 'person',
      url: 'https://linkedin.com/in/usuario'
    },
    {
      label: 'E-mail',
      icon: 'email',
      url: 'mailto:contato@email.com'
    }
  ];
}
