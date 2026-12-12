import { test, expect } from 'vitest'
import { calcularTotal, converterParaCentavos, formatarReais, formatarData, filtrarPorMes } from './gastos.js'

test('lista vazia devolve 0', () => {
  expect(calcularTotal([])).toBe(0)
})

test('um gasto devolve o próprio valor', () => {
  expect(calcularTotal([{ valorCentavos: 8540 }])).toBe(8540)
})

test('vários gastos somam corretamente', () => {
  const gastos = [{ valorCentavos: 8540 }, { valorCentavos: 1210 }, { valorCentavos: 3820 }]
  expect(calcularTotal(gastos)).toBe(13570)
})

test('10 centavos + 20 centavos dá exatamente 30', () => {
  expect(calcularTotal([{ valorCentavos: 10 }, { valorCentavos: 20 }])).toBe(30)
})

test('um gasto de 1 centavo é somado', () => {
  expect(calcularTotal([{ valorCentavos: 1 }])).toBe(1)
})

test('85.40 vira 8540 centavos', () => {
  expect(converterParaCentavos('85.40')).toEqual({ valido: true, valorCentavos: 8540 })
})

test('19.99 vira 1999 centavos (sem erro de arredondamento)', () => {
  expect(converterParaCentavos('19.99')).toEqual({ valido: true, valorCentavos: 1999 })
})

test('número inteiro é aceito', () => {
  expect(converterParaCentavos('10')).toEqual({ valido: true, valorCentavos: 1000 })
})

test('vazio e só espaços são inválidos', () => {
  expect(converterParaCentavos('').valido).toBe(false)
  expect(converterParaCentavos('   ').valido).toBe(false)
})

test('espaço no valor é inválido', () => {
  expect(converterParaCentavos('8 5').valido).toBe(false)
  expect(converterParaCentavos(' 5').valido).toBe(false)
})

test('letras e notação científica são inválidas', () => {
  expect(converterParaCentavos('abc').valido).toBe(false)
  expect(converterParaCentavos('1e3').valido).toBe(false)
})

test('vírgula é inválida', () => {
  expect(converterParaCentavos('85,40').valido).toBe(false)
})

test('zero e negativo são inválidos', () => {
  expect(converterParaCentavos('0').valido).toBe(false)
  expect(converterParaCentavos('-5').valido).toBe(false)
})

test('mais de duas casas decimais mostra a mensagem certa', () => {
  expect(converterParaCentavos('19.999')).toEqual({ valido: false, erro: 'No máximo duas casas decimais' })
})

test('8540 centavos vira R$ 85,40', () => {
  expect(formatarReais(8540)).toBe('R$ 85,40')
})

test('zero centavos vira R$ 0,00', () => {
  expect(formatarReais(0)).toBe('R$ 0,00')
})

test('1 centavo vira R$ 0,01', () => {
  expect(formatarReais(1)).toBe('R$ 0,01')
})

test('valor com milhar usa ponto e vírgula', () => {
  expect(formatarReais(123456)).toBe('R$ 1.234,56')
})

test('2026-12-03 vira 03/12/2026', () => {
  expect(formatarData('2026-12-03')).toBe('03/12/2026')
})

test('dia e mês com zero à esquerda são mantidos', () => {
  expect(formatarData('2027-01-09')).toBe('09/01/2027')
})

test('filtrarPorMes devolve só os gastos do mês pedido', () => {
  const gastos = [{ data: '2026-12-03' }, { data: '2026-11-30' }, { data: '2025-12-03' }]
  expect(filtrarPorMes(gastos, '2026-12')).toEqual([{ data: '2026-12-03' }])
})

test('filtrarPorMes devolve lista vazia se o mês não tem gastos', () => {
  expect(filtrarPorMes([{ data: '2026-12-03' }], '2026-10')).toEqual([])
})

test('filtrarPorMes com lista vazia devolve lista vazia', () => {
  expect(filtrarPorMes([], '2026-12')).toEqual([])
})