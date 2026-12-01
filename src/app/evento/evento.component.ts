import { CommonModule, DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CAPACIDADE_MAXIMA, Evento, LocalEvento, NovoEvento, Participante, vagasValidas } from './evento.model';
import { ParticipanteComponent } from '../participante/participante.component';
import { ResumoPipe } from '../pipes/resumo-pipe';
import { TituloPipe } from '../pipes/titulo-pipe';

@Component({
  selector: 'app-evento',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ParticipanteComponent,
    DatePipe,
    ResumoPipe,
    TituloPipe
  ],
  templateUrl: './evento.html',
  styleUrl: './evento.css'
})
export class EventoComponent {
  eventos: Evento[] = [];
  eventoSelecionado: Evento | null = null;
  erroVagas = '';
  readonly locais = Object.keys(CAPACIDADE_MAXIMA) as LocalEvento[];
  novoEvento: NovoEvento = this.formularioEventoVazio();

  get capacidadeMaxima(): number | null {
    return this.novoEvento.local ? CAPACIDADE_MAXIMA[this.novoEvento.local] : null;
  }

  cadastrarEvento(form: NgForm): void {
    form.control.markAllAsTouched();
    this.validarVagas();

    const nome = this.novoEvento.nome.trim();
    const { local, vagas, emailResponsavel } = this.novoEvento;
    if (
      !form.valid ||
      !nome ||
      !local ||
      vagas === null ||
      !vagasValidas(local, vagas)
    ) {
      return;
    }

    const evento: Evento = {
      id: Date.now(),
      nome,
      data: this.novoEvento.data,
      descricao: this.novoEvento.descricao.trim(),
      vagas,
      emailResponsavel: emailResponsavel.trim(),
      local,
      participantes: []
    };

    this.eventos.push(evento);
    this.eventoSelecionado = evento;
    this.novoEvento = this.formularioEventoVazio();
    this.erroVagas = '';
    form.resetForm(this.novoEvento);
  }

  alterarLocal(local: LocalEvento | ''): void {
    this.novoEvento.local = local;
    this.validarVagas();
  }

  alterarVagas(vagas: number | null): void {
    this.novoEvento.vagas = vagas;
    this.validarVagas();
  }

  selecionarEvento(evento: Evento): void {
    this.eventoSelecionado = evento;
  }

  adicionarParticipante(participante: Participante): void {
    this.eventoSelecionado?.participantes.push(participante);
  }

  private formularioEventoVazio(): NovoEvento {
    return {
      nome: '',
      data: '',
      descricao: '',
      vagas: null,
      emailResponsavel: '',
      local: ''
    };
  }

  private validarVagas(): void {
    const { local, vagas } = this.novoEvento;
    if (vagas === null) {
      this.erroVagas = '';
    } else if (!Number.isInteger(vagas)) {
      this.erroVagas = 'Informe um número inteiro de vagas.';
    } else if (vagas < 1) {
      this.erroVagas = 'A quantidade mínima é 1 vaga.';
    } else if (!local) {
      this.erroVagas = 'Selecione o local para verificar o limite de vagas.';
    } else if (!vagasValidas(local, vagas)) {
      this.erroVagas = `O limite para ${local} é ${CAPACIDADE_MAXIMA[local]} vagas.`;
    } else {
      this.erroVagas = '';
    }
  }
}
