import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mascaraEmail',
})
export class MascaraEmailPipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    if (!value) return '';

    const separador = value.lastIndexOf('@');
    if (separador < 0) return value;

    const usuario = value.slice(0, separador);
    const dominio = value.slice(separador + 1);
    const visiveis = usuario.slice(0, 2);
    return `${visiveis}${'*'.repeat(Math.max(0, usuario.length - visiveis.length))}@${dominio}`;
  }

}
