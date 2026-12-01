import { describe, expect, it } from 'vitest';
import { TelefonePipe } from './telefone-pipe';

describe('TelefonePipe', () => {
  const pipe = new TelefonePipe();

  it('formata celular', () => {
    expect(pipe.transform('71988887777')).toBe('(71) 98888-7777');
  });

  it('formata telefone fixo', () => {
    expect(pipe.transform('7133334444')).toBe('(71) 3333-4444');
  });

  it('reformata um telefone já formatado', () => {
    expect(pipe.transform('(71) 98888-7777')).toBe('(71) 98888-7777');
  });

  it('devolve o que não reconhece', () => {
    expect(pipe.transform('123')).toBe('123');
  });

  it('retorna vazio para null ou string vazia', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform('')).toBe('');
  });
});
