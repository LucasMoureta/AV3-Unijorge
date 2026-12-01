import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'resumo',
})
export class ResumoPipe implements PipeTransform {

  transform(value: string | null | undefined, limite = 30): string {
    if (!value?.trim()) return '';
    if (value.length <= limite) return value;
    if (limite < 1) return '';

    const palavras = value.trim().split(/\s+/);
    let resumo = '';
    for (const palavra of palavras) {
      const candidato = resumo ? `${resumo} ${palavra}` : palavra;
      if (`${candidato}…`.length > limite) break;
      resumo = candidato;
    }
    return resumo ? `${resumo}…` : '…';
  }

}
