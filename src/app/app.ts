import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaItens } from "./lista-itens/lista-itens";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListaItens],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('form-project');
}
