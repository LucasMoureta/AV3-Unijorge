import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titulo',
})
export class TituloPipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    if (!value?.trim()) return '';

    const conectivos = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'a', 'ao', 'à', 'em', 'no', 'na', 'nos', 'nas', 'por', 'com']);
    return value.trim().split(/\s+/).map((palavra, indice) => {
      const minuscula = palavra.toLocaleLowerCase('pt-BR');
      if (indice > 0 && conectivos.has(minuscula)) return minuscula;
      return `${minuscula[0].toLocaleUpperCase('pt-BR')}${minuscula.slice(1)}`;
    }).join(' ');
  }

}
