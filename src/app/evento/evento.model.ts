export type LocalEvento = 'Auditório' | 'Sala 101' | 'Laboratório 1' | 'Laboratório 2';

export const CAPACIDADE_MAXIMA: Readonly<Record<LocalEvento, number>> = {
  'Auditório': 200,
  'Sala 101': 200,
  'Laboratório 1': 30,
  'Laboratório 2': 30
};

export interface Evento {
  id: number;
  nome: string;
  data: string;
  descricao: string;
  vagas: number;
  emailResponsavel: string;
  local: LocalEvento;
  participantes: Participante[];
}

export interface NovoEvento {
  nome: string;
  data: string;
  descricao: string;
  vagas: number | null;
  emailResponsavel: string;
  local: LocalEvento | '';
}

export function vagasValidas(local: LocalEvento, vagas: number): boolean {
  return Number.isInteger(vagas) && vagas > 0 && vagas <= CAPACIDADE_MAXIMA[local];
}

export type FormaPagamento = 'pix' | 'cartao' | 'boleto' | 'dinheiro' | '';

export interface Participante {
  id: number;
  eventoId: number;
  descricao: string;
  email: string;
  telefone: string;
  formaPagamento: FormaPagamento;
}

export type NovoParticipante = Omit<Participante, 'id' | 'eventoId'>;
