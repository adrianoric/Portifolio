import { Component } from '@angular/core';
import { Header } from "./components/header/header";
import { Hero } from "./components/hero/hero";
import { Sobre } from "./components/sobre/sobre";
import { Footer } from "./components/footer/footer";
import { Projetos } from "./components/projetos/projetos";
import { Skills } from './components/skills/skills';
import { Contato } from './components/contato/contato';

@Component({
  selector: 'app-root',
  imports: [ Header, Hero, Sobre, Skills, Projetos, Contato, Footer ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'meu-portifolio';
}
