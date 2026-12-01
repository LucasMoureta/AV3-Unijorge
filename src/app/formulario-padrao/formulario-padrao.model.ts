import { FormControl } from '@angular/forms';

export const GENEROS = [
  'Feminino',
  'Masculino',
  'Não binário',
  'Outro',
  'Prefiro não informar'
] as const;
export type Genero = typeof GENEROS[number];

export const VINCULOS = ['Aluno', 'Professor', 'Convidado'] as const;
export type VinculoAcademico = typeof VINCULOS[number];

export const CURSOS = [
  'Engenharia de Computação',
  'Ciências da Computação',
  'Sistemas de Informação'
] as const;
export type CursoAcademico = typeof CURSOS[number];

export interface FormularioPadraoControls {
  nomeCompleto: FormControl<string>;
  dataNascimento: FormControl<string>;
  genero: FormControl<Genero | ''>;
  email: FormControl<string>;
  telefone: FormControl<string>;
  cep: FormControl<string>;
  vinculo: FormControl<VinculoAcademico | ''>;
  curso: FormControl<CursoAcademico | ''>;
  senha: FormControl<string>;
  repetirSenha: FormControl<string>;
  receberEmails: FormControl<boolean>;
  observacoes: FormControl<string>;
}
