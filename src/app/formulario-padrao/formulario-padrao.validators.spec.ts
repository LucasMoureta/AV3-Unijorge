import { FormControl, FormGroup } from '@angular/forms';
import { describe, expect, it } from 'vitest';
import {
  cepValidator,
  dataNascimentoValidator,
  nomeCompletoValidator,
  opcaoValidator,
  senhaForteValidator,
  senhasIguaisValidator,
  telefoneBrasileiroValidator
} from './formulario-padrao.validators';

describe('validadores do formulário padrão', () => {
  it('valida nome completo com letras e sobrenome', () => {
    expect(nomeCompletoValidator(new FormControl('João da Silva'))).toBeNull();
    expect(nomeCompletoValidator(new FormControl('Ana'))).toEqual({ nomeCompleto: true });
    expect(nomeCompletoValidator(new FormControl('Ana 123'))).toEqual({ nomeCompleto: true });
  });

  it('rejeita data inválida e data de nascimento futura', () => {
    expect(dataNascimentoValidator(new FormControl('2026-02-31'))).toEqual({ dataInvalida: true });

    const amanha = new Date();
    amanha.setDate(amanha.getDate() + 1);
    const dataFutura = [
      amanha.getFullYear(),
      String(amanha.getMonth() + 1).padStart(2, '0'),
      String(amanha.getDate()).padStart(2, '0')
    ].join('-');
    expect(dataNascimentoValidator(new FormControl(dataFutura))).toEqual({ dataFutura: true });
    expect(dataNascimentoValidator(new FormControl('2000-01-01'))).toBeNull();
  });

  it('valida telefones brasileiros com DDD', () => {
    expect(telefoneBrasileiroValidator(new FormControl('(71) 98888-7777'))).toBeNull();
    expect(telefoneBrasileiroValidator(new FormControl('+55 71 3333-4444'))).toBeNull();
    expect(telefoneBrasileiroValidator(new FormControl('123'))).toEqual({ telefoneFormato: true });
  });

  it('valida CEP com e sem hífen', () => {
    expect(cepValidator(new FormControl('40140-110'))).toBeNull();
    expect(cepValidator(new FormControl('40140110'))).toBeNull();
    expect(cepValidator(new FormControl('40140-11'))).toEqual({ cepFormato: true });
  });

  it('aceita somente valores acadêmicos predefinidos', () => {
    const validarVinculo = opcaoValidator(['Aluno', 'Professor', 'Convidado']);
    expect(validarVinculo(new FormControl('Aluno'))).toBeNull();
    expect(validarVinculo(new FormControl('Visitante'))).toEqual({ opcaoInvalida: true });
  });

  it('exige senha forte', () => {
    expect(senhaForteValidator(new FormControl('Abcdefg1!'))).toBeNull();
    expect(senhaForteValidator(new FormControl('abcdefg1!'))).toEqual({ senhaFraca: true });
  });

  it('exige que as senhas sejam iguais', () => {
    const diferentes = new FormGroup({
      senha: new FormControl('Abcdefg1!', { nonNullable: true }),
      repetirSenha: new FormControl('Abcdefg2!', { nonNullable: true })
    }, { validators: senhasIguaisValidator });
    const iguais = new FormGroup({
      senha: new FormControl('Abcdefg1!', { nonNullable: true }),
      repetirSenha: new FormControl('Abcdefg1!', { nonNullable: true })
    }, { validators: senhasIguaisValidator });

    expect(diferentes.hasError('senhasDiferentes')).toBe(true);
    expect(iguais.valid).toBe(true);
  });
});
