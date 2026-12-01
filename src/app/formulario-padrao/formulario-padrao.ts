import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {
  CURSOS,
  FormularioPadraoControls,
  GENEROS,
  VINCULOS
} from './formulario-padrao.model';
import {
  cepValidator,
  dataNascimentoValidator,
  nomeCompletoValidator,
  opcaoValidator,
  senhaForteValidator,
  senhasIguaisValidator,
  telefoneBrasileiroValidator
} from './formulario-padrao.validators';

type CampoFormulario = keyof FormularioPadraoControls;

@Component({
  selector: 'app-formulario-padrao',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './formulario-padrao.html',
  styleUrl: './formulario-padrao.css'
})
export class FormularioPadraoComponent {
  readonly generos = GENEROS;
  readonly vinculos = VINCULOS;
  readonly cursos = CURSOS;
  tentouSalvar = false;
  mensagem = '';

  readonly form = new FormGroup<FormularioPadraoControls>({
    nomeCompleto: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, nomeCompletoValidator]
    }),
    dataNascimento: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, dataNascimentoValidator]
    }),
    genero: new FormControl<'' | typeof GENEROS[number]>('', {
      nonNullable: true,
      validators: [Validators.required, opcaoValidator(GENEROS)]
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),
    telefone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, telefoneBrasileiroValidator]
    }),
    cep: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, cepValidator]
    }),
    vinculo: new FormControl<'' | typeof VINCULOS[number]>('', {
      nonNullable: true,
      validators: [Validators.required, opcaoValidator(VINCULOS)]
    }),
    curso: new FormControl<'' | typeof CURSOS[number]>('', {
      nonNullable: true,
      validators: [Validators.required, opcaoValidator(CURSOS)]
    }),
    senha: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, senhaForteValidator]
    }),
    repetirSenha: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    receberEmails: new FormControl(false, { nonNullable: true }),
    observacoes: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(500)]
    })
  }, { validators: senhasIguaisValidator });

  get hoje(): string {
    const data = new Date();
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');
    return `${ano}-${mes}-${dia}`;
  }

  get senhasDiferentes(): boolean {
    return this.form.hasError('senhasDiferentes') &&
      (this.form.controls.repetirSenha.touched || this.tentouSalvar);
  }

  erroCampo(campo: CampoFormulario): string {
    const controle = this.form.controls[campo];
    if (!controle.errors || (!controle.touched && !this.tentouSalvar)) return '';
    const erros = controle.errors;

    if (erros['required']) return 'Campo obrigatório.';
    if (erros['email']) return 'Informe um e-mail válido.';
    if (erros['opcaoInvalida']) return 'Selecione uma opção válida.';
    if (erros['nomeCompleto']) return 'Informe nome e sobrenome usando letras.';
    if (erros['dataInvalida']) return 'Informe uma data de nascimento válida.';
    if (erros['dataFutura']) return 'A data de nascimento não pode ser futura.';
    if (erros['telefoneFormato']) return 'Informe um telefone com DDD e 10 ou 11 dígitos.';
    if (erros['cepFormato']) return 'Informe um CEP válido, com 8 dígitos.';
    if (erros['senhaFraca']) return 'Use 8 caracteres ou mais, com maiúscula, minúscula, número e símbolo.';
    if (erros['maxlength']) return 'Use no máximo 500 caracteres.';
    return 'Valor inválido.';
  }

  salvar(): void {
    this.tentouSalvar = true;
    this.form.markAllAsTouched();
    this.mensagem = '';
    if (this.form.invalid) return;

    this.mensagem = 'Formulário validado com sucesso.';
  }

  limpar(): void {
    this.form.reset();
    this.tentouSalvar = false;
    this.mensagem = '';
  }
}
