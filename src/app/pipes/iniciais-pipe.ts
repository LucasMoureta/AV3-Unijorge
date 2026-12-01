import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'iniciais',
})
export class IniciaisPipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    if (!value?.trim()) return '';

    const conectivos = new Set(['de', 'da', 'do', 'das', 'dos', 'e']);
    const partes = value.trim().split(/\s+/).filter((parte) => !conectivos.has(parte.toLocaleLowerCase('pt-BR')));
    if (partes.length === 0) return '';

    const iniciais = partes[0][0] + (partes.length > 1 ? partes[partes.length - 1][0] : '');
    return iniciais.toLocaleUpperCase('pt-BR');
  }

}
