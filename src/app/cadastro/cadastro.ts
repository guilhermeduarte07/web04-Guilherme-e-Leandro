import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Cliente } from '../model/cliente';

import { ClienteService } from '../service/cliente.service';

@Component({
  selector: 'app-cadastro',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css'
})

export class CadastroComponent implements OnInit {

  cliente: Cliente = {

    id: 0,
    nome: '',
    email: ''

  };

  clientes: Cliente[] = [];

  editando = false;

  constructor(private service: ClienteService) {}

  ngOnInit(): void {

    this.listar();

  }

  listar() {

    this.service.listar()
    .subscribe(retorno => {

      this.clientes = retorno;

    });

  }

  salvar() {

    if(this.editando) {

      this.service.atualizar(this.cliente)
      .subscribe(() => {

        this.listar();

        this.limpar();

      });

    } else {

      this.service.cadastrar(this.cliente)
      .subscribe(() => {

        this.listar();

        this.limpar();

      });

    }

  }

  editar(cliente: Cliente) {

    this.cliente = {...cliente};

    this.editando = true;

  }

  excluir(id: number) {

    this.service.deletar(id)
    .subscribe(() => {

      this.listar();

    });

  }

  limpar() {

    this.cliente = {

      id: 0,
      nome: '',
      email: ''

    };

    this.editando = false;

  }

}