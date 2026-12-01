import { describe, expect, it } from 'vitest';
import { MascaraEmailPipe } from './mascara-email-pipe';

describe('MascaraEmailPipe', () => {
  const pipe = new MascaraEmailPipe();

  it('mascara o usuário e mantém o domínio', () => {
    expect(pipe.transform('joaosilva@gmail.com')).toBe('jo*******@gmail.com');
  });

  it('retorna vazio para e-mail ausente', () => {
    expect(pipe.transform('')).toBe('');
    expect(pipe.transform(null)).toBe('');
  });

  it('devolve um valor sem arroba sem mascará-lo', () => {
    expect(pipe.transform('nao-e-email')).toBe('nao-e-email');
  });
});
