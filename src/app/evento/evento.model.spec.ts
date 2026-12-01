import { describe, expect, it } from 'vitest';
import { vagasValidas } from './evento.model';

describe('vagasValidas', () => {
  it('allows the full capacity of the auditorium and room 101', () => {
    expect(vagasValidas('Auditório', 200)).toBe(true);
    expect(vagasValidas('Sala 101', 200)).toBe(true);
  });

  it('rejects auditorium and room 101 capacity overflow', () => {
    expect(vagasValidas('Auditório', 201)).toBe(false);
    expect(vagasValidas('Sala 101', 201)).toBe(false);
  });

  it('allows 30 seats and rejects overflow in both laboratories', () => {
    expect(vagasValidas('Laboratório 1', 30)).toBe(true);
    expect(vagasValidas('Laboratório 2', 30)).toBe(true);
    expect(vagasValidas('Laboratório 1', 31)).toBe(false);
    expect(vagasValidas('Laboratório 2', 31)).toBe(false);
  });

  it('rejects zero, negative and fractional capacities', () => {
    expect(vagasValidas('Auditório', 0)).toBe(false);
    expect(vagasValidas('Sala 101', -1)).toBe(false);
    expect(vagasValidas('Laboratório 1', 1.5)).toBe(false);
  });
});
