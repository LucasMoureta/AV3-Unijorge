import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'diasPara',
})
export class DiasParaPipe implements PipeTransform {

  transform(data: string, hoje: Date = new Date()): string {
    if (!data) return '';

    const correspondencia = /^(\d{4})-(\d{2})-(\d{2})$/.exec(data);
    if (!correspondencia) return data;

    const [, anoTexto, mesTexto, diaTexto] = correspondencia;
    const ano = Number(anoTexto);
    const mes = Number(mesTexto);
    const dia = Number(diaTexto);
    const dataEvento = Date.UTC(ano, mes - 1, dia);
    const dataValidada = new Date(dataEvento);
    if (
      dataValidada.getUTCFullYear() !== ano ||
      dataValidada.getUTCMonth() !== mes - 1 ||
      dataValidada.getUTCDate() !== dia
    ) {
      return data;
    }

    const hojeUtc = Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
    const dias = (dataEvento - hojeUtc) / 86_400_000;
    if (dias < 0) return 'Encerrado';
    if (dias === 0) return 'Hoje';
    if (dias === 1) return 'Amanhã';
    return `Faltam ${dias} dias`;
  }

}
