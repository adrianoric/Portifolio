import { Component } from '@angular/core';
interface Projeto {
  nome: string;
  descricao: string;
  link: string;
}
@Component({
  selector: 'app-projetos',
  imports: [],
  templateUrl: './projetos.html',
  styleUrl: './projetos.css',
})
export class Projetos {
  projetos: Projeto[] = [
    {
      nome: 'Portfólio Pessoal',
      descricao: 'Um site para mostrar meus projetos e habilidades.',
      link: 'https://github.com/adrianoric/Portifolio',
    },
    {
      nome: 'Sistema Pinpag',
      descricao: 'Aplicação frontend desenvolvida para em Angular para fintech',
      link: 'https://github.com/adrianoric',
    },
    {
      nome: 'Estudos de Angular',
      descricao: 'Repositórios com exercicios e aprendizados em Angular.',
      link: 'https://github.com/adrianoric',
    },
  ];
}
