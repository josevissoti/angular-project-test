import { Component } from '@angular/core';

@Component({
selector: 'app-lista-itens',
templateUrl: './lista-itens.html',
styleUrls: ['./lista-itens.css']
})
export class ListaItens {
itens = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];
}