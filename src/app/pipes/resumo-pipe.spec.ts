import { describe, expect, it } from 'vitest';
import { ResumoPipe } from './resumo-pipe';

describe('ResumoPipe', () => {
  const pipe = new ResumoPipe();
  const descricao = 'Semana de Tecnologia da Unijorge com palestras e oficinas';

  it('usa o limite padrão sem partir palavras', () => {
    expect(pipe.transform(descricao)).toBe('Semana de Tecnologia da…');
  });

  it('aceita limite informado sem partir palavras', () => {
    expect(pipe.transform(descricao, 40)).toBe('Semana de Tecnologia da Unijorge com…');
  });

  it('não acrescenta reticências se o texto já cabe', () => {
    expect(pipe.transform('Evento curto')).toBe('Evento curto');
  });

  it('retorna vazio para descrição vazia', () => {
    expect(pipe.transform('')).toBe('');
  });
});
