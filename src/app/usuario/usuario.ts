import { Component } from '@angular/core';
import { NgForOf, AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';

import { UsuarioService } from './usuario.service';
import {Usuario} from '../models/usuario';


@Component({
  selector: 'app-usuario',
  standalone: true,
  imports: [NgForOf, AsyncPipe],
  templateUrl: './usuario.html',
  styleUrls: ['./usuario.css'], // <-- corregido, era styleUrl
})
export class UsuarioComponent {
  usuarios!: Observable<Usuario[]>; // <-- cambia unknown[] por Usuario[]

  constructor(private readonly usuarioService: UsuarioService) {
    this.usuarios = this.usuarioService.getAll(); // Observable<Usuario[]>
  }
}
