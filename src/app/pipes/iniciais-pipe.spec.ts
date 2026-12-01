import { describe, expect, it } from 'vitest';
import { IniciaisPipe } from './iniciais-pipe';

describe('IniciaisPipe', () => {
  const pipe = new IniciaisPipe();

  it('usa a inicial do primeiro e do último nome', () => {
    expect(pipe.transform('Maria da Silva Santos')).toBe('MS');
  });

  it('ignora conectivos e espaços sobrando', () => {
    expect(pipe.transform(' joão guedes de brito ')).toBe('JB');
  });

  it('aceita um nome só', () => {
    expect(pipe.transform('Ana')).toBe('A');
  });

  it('retorna vazio para texto vazio ou só espaços', () => {
    expect(pipe.transform('')).toBe('');
    expect(pipe.transform('   ')).toBe('');
  });
});
