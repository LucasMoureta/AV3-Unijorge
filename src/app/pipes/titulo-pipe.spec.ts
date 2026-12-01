import { describe, expect, it } from 'vitest';
import { TituloPipe } from './titulo-pipe';

describe('TituloPipe', () => {
  const pipe = new TituloPipe();

  it('mantém conectivos em minúsculas', () => {
    expect(pipe.transform('semana de tecnologia da unijorge')).toBe('Semana de Tecnologia da Unijorge');
  });

  it('capitaliza conectivos quando iniciam o título', () => {
    expect(pipe.transform('DE VOLTA AO CAMPUS')).toBe('De Volta ao Campus');
  });

  it('retorna vazio quando recebe só espaços', () => {
    expect(pipe.transform(' ')).toBe('');
  });
});
