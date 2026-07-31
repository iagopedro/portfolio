import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';

interface Project {
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
  demoUrl?: string;
}

@Component({
  selector: 'app-projects',
  imports: [MatCardModule, MatButtonModule, MatIconModule, MatChipsModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'E-commerce Dashboard',
      description: 'Painel administrativo para gestão de produtos, pedidos e clientes com gráficos interativos e relatórios em tempo real.',
      tags: ['Angular', 'TypeScript', 'Material UI', 'Chart.js'],
      repoUrl: 'https://github.com/usuario/ecommerce-dashboard',
      demoUrl: 'https://demo.example.com'
    },
    {
      title: 'Task Manager API',
      description: 'API RESTful completa para gerenciamento de tarefas com autenticação JWT, validação de dados e documentação Swagger.',
      tags: ['Node.js', 'Express', 'PostgreSQL', 'JWT'],
      repoUrl: 'https://github.com/usuario/task-manager-api'
    },
    {
      title: 'Weather App',
      description: 'Aplicação de consulta climática com geolocalização, previsão de 7 dias e interface responsiva com tema escuro.',
      tags: ['Angular', 'RxJS', 'OpenWeather API', 'SCSS'],
      repoUrl: 'https://github.com/usuario/weather-app',
      demoUrl: 'https://weather.example.com'
    },
    {
      title: 'Blog Pessoal',
      description: 'Blog com sistema de markdown, categorias, busca full-text e painel de administração para gestão de conteúdo.',
      tags: ['Angular', 'Firebase', 'Markdown', 'SSR'],
      repoUrl: 'https://github.com/usuario/personal-blog',
      demoUrl: 'https://blog.example.com'
    }
  ];
}
