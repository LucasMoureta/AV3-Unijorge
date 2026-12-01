import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const nomeCompletoValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const nome = typeof control.value === 'string' ? control.value.trim() : '';
  if (!nome) return null;
  return /^\p{L}+(?:[ '-]\p{L}+)+$/u.test(nome) ? null : { nomeCompleto: true };
};

export const dataNascimentoValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const valor = control.value;
  if (!valor) return null;
  if (typeof valor !== 'string') return { dataInvalida: true };

  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor);
  if (!partes) return { dataInvalida: true };

  const ano = Number(partes[1]);
  const mes = Number(partes[2]);
  const dia = Number(partes[3]);
  const data = new Date(0);
  data.setUTCHours(0, 0, 0, 0);
  data.setUTCFullYear(ano, mes - 1, dia);
  if (
    data.getUTCFullYear() !== ano ||
    data.getUTCMonth() !== mes - 1 ||
    data.getUTCDate() !== dia
  ) {
    return { dataInvalida: true };
  }

  const hoje = new Date();
  const hojeUtc = new Date(0);
  hojeUtc.setUTCHours(0, 0, 0, 0);
  hojeUtc.setUTCFullYear(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  return data.getTime() > hojeUtc.getTime() ? { dataFutura: true } : null;
};

export const telefoneBrasileiroValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const valor = typeof control.value === 'string' ? control.value.trim() : '';
  if (!valor) return null;
  if (!/^[\d\s()+.-]+$/.test(valor)) return { telefoneFormato: true };

  let digitos = valor.replace(/\D/g, '');
  if (digitos.startsWith('55') && (digitos.length === 12 || digitos.length === 13)) {
    digitos = digitos.slice(2);
  }
  return /^\d{10,11}$/.test(digitos) ? null : { telefoneFormato: true };
};

export const cepValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const valor = typeof control.value === 'string' ? control.value.trim() : '';
  if (!valor) return null;
  return /^\d{5}-?\d{3}$/.test(valor) ? null : { cepFormato: true };
};

export function opcaoValidator(opcoes: readonly string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    return opcoes.includes(control.value) ? null : { opcaoInvalida: true };
  };
}

export const senhaForteValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const senha = typeof control.value === 'string' ? control.value : '';
  if (!senha) return null;

  const forte =
    Array.from(senha).length >= 8 &&
    /\p{Lu}/u.test(senha) &&
    /\p{Ll}/u.test(senha) &&
    /\p{N}/u.test(senha) &&
    /[^\p{L}\p{N}\s]/u.test(senha);

  return forte ? null : { senhaFraca: true };
};

export const senhasIguaisValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const senha = control.get('senha')?.value;
  const repetirSenha = control.get('repetirSenha')?.value;
  if (!senha || !repetirSenha) return null;
  return senha === repetirSenha ? null : { senhasDiferentes: true };
};
