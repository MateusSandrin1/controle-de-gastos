export function calcularTotal(gastos) {
  return gastos.reduce((acumulado, gasto) => acumulado + gasto.valorCentavos, 0)
}

export function converterParaCentavos(texto) {
  if (texto.trim() === '') {
    return { valido: false, erro: 'Digite um valor' }
  }
  if (!/^\d+(\.\d+)?$/.test(texto)) {
    return { valido: false, erro: 'Entrada inválida' }
  }
  const casas = texto.includes('.') ? texto.split('.')[1].length : 0
  if (casas > 2) {
    return { valido: false, erro: 'No máximo duas casas decimais' }
  }
  const valorCentavos = Math.round(Number(texto) * 100)
  if (valorCentavos <= 0) {
    return { valido: false, erro: 'O valor deve ser maior que zero' }
  }
  return { valido: true, valorCentavos }
}

export function formatarReais(valorCentavos) {
  return (valorCentavos / 100)
    .toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    .replace(/\u00A0/g, ' ')
}

export function formatarData(texto) {
  const [ano, mes, dia] = texto.split('-')
  return `${dia}/${mes}/${ano}`
}

export function filtrarPorMes(gastos, anoMes) {
  return gastos.filter((gasto) => gasto.data.startsWith(anoMes))
}