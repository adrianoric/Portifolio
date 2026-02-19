import { Component } from '@angular/core';
interface SkillItem {
  nome: string;
  icone: string;
}

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  skills: SkillItem[] = [
    { nome: 'Angular', icone: '🅰️' },
    { nome: 'TypeScript', icone: '🔷' },
    { nome: 'JavaScript', icone: '🟨' },
    { nome: 'HTML', icone: '🟧' },
    { nome: 'CSS', icone: '🔵' },
    { nome: 'Git', icone: '🐙' },
  ];

}
