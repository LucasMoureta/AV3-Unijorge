import { describe, expect, it } from 'vitest';
import { DiasParaPipe } from './dias-para-pipe';

describe('DiasParaPipe', () => {
  const pipe = new DiasParaPipe();
  const hoje = new Date(2026, 10, 10);

  it('identifica hoje', () => {
    expect(pipe.transform('2026-11-10', hoje)).toBe('Hoje');
  });

  it('identifica amanhã', () => {
    expect(pipe.transform('2026-11-11', hoje)).toBe('Amanhã');
  });

  it('calcula dias restantes no mesmo mês', () => {
    expect(pipe.transform('2026-11-20', hoje)).toBe('Faltam 10 dias');
  });

  it('calcula dias restantes entre meses', () => {
    expect(pipe.transform('2026-12-01', hoje)).toBe('Faltam 21 dias');
  });

  it('encerra eventos passados', () => {
    expect(pipe.transform('2026-11-09', hoje)).toBe('Encerrado');
  });

  it('retorna vazio para uma data vazia', () => {
    expect(pipe.transform('', hoje)).toBe('');
  });
});
