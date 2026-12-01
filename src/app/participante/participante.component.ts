import { CommonModule, DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Evento, NovoParticipante, Participante } from '../evento/evento.model';
import { DiasParaPipe } from '../pipes/dias-para-pipe';
import { FormaPagamentoPipe } from '../pipes/forma-pagamento-pipe';
import { IniciaisPipe } from '../pipes/iniciais-pipe';
import { MascaraEmailPipe } from '../pipes/mascara-email-pipe';
import { TelefonePipe } from '../pipes/telefone-pipe';
import { TituloPipe } from '../pipes/titulo-pipe';

@Component({
  selector: 'app-participante',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DatePipe,
    DiasParaPipe,
    FormaPagamentoPipe,
    IniciaisPipe,
    MascaraEmailPipe,
    TelefonePipe,
    TituloPipe
  ],
  templateUrl: './participante.html',
  styleUrl: './participante.css'
})
export class ParticipanteComponent {
  @Input({ required: true }) evento!: Evento;
  @Output() participanteCadastrado = new EventEmitter<Participante>();

  novoParticipante: NovoParticipante = this.formularioVazio();

  cadastrar(): void {
    const participante: Participante = {
      ...this.novoParticipante,
      descricao: this.novoParticipante.descricao.trim(),
      email: this.novoParticipante.email.trim(),
      telefone: this.novoParticipante.telefone.trim(),
      id: Date.now(),
      eventoId: this.evento.id
    };

    if (!participante.descricao || !participante.email || !participante.telefone) return;

    this.participanteCadastrado.emit(participante);
    this.novoParticipante = this.formularioVazio();
  }

  private formularioVazio(): NovoParticipante {
    return {
      descricao: '',
      email: '',
      telefone: '',
      formaPagamento: 'pix'
    };
  }
}
