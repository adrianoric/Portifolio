import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contato',
  imports: [FormsModule],
  templateUrl: './contato.html',
  styleUrl: './contato.css',
})
export class Contato {
  nome: string = '';
  email: string = '';
  mensagem: string = '';

  enviar() {
    if (!this.nome || !this.email || !this.mensagem) {
      alert('Por favor, preencha todos os campos.');
      return;
    }
    console.log('Nome:', this.nome);
    console.log('Email:', this.email);
    console.log('Mensagem:', this.mensagem);
    alert(`Obrigado, ${this.nome}! Mensagem enviada.`);

    this.nome = '';
    this.email = '';
    this.mensagem = '';
  }
}
