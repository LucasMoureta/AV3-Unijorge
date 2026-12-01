import { Pipe, PipeTransform } from '@angular/core';
import { FormaPagamento } from '../evento/evento.model';

@Pipe({
  name: 'formaPagamento',
})
export class FormaPagamentoPipe implements PipeTransform {

  transform(value: FormaPagamento | null | undefined): string {
    if (value == null) return 'Não informado';

    const labels: Record<FormaPagamento, string> = {
      pix: 'Pix',
      cartao: 'Cartão de crédito',
      boleto: 'Boleto',
      dinheiro: 'Dinheiro',
      '': 'Não informado'
    };
    return labels[value];
  }

}
