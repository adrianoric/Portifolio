import { Component } from '@angular/core';

@Component({
  selector: 'app-sobre',
  imports: [],
  templateUrl: './sobre.html',
  styleUrl: './sobre.css',
})
export class Sobre {
  habilidades: string[] = [

    "Angular",
    "TypeScript",
    "HTML & CSS",
    "Git & GitHub",
    "Node.js",
    "VS Code",
  ];
}
