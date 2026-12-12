import { useState, useEffect } from 'react'
import './App.css'
import {
  calcularTotal,
  converterParaCentavos,
  formatarReais,
  formatarData,
  filtrarPorMes,
} from './gastos.js'

const CATEGORIAS = ['Mercado', 'Lazer', 'Gasto fixo', 'Outros']
const CHAVE = 'controle-de-gastos'

function hoje() {
  const d = new Date()
  const mes = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mes}-${dia}`
}

function carregarGastos() {
  try {
    const salvo = localStorage.getItem(CHAVE)
    return salvo ? JSON.parse(salvo) : []
  } catch {
    return []
  }
}

function App() {
  const [gastos, setGastos] = useState(carregarGastos)
  const [descricao, setDescricao] = useState('')
  const [valor, setValor] = useState('')
  const [data, setData] = useState(hoje)
  const [categoria, setCategoria] = useState(CATEGORIAS[0])
  const [erro, setErro] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(gastos))
    } catch {
      // se o navegador não deixar salvar, o site continua funcionando
    }
  }, [gastos])

  function adicionar(evento) {
    evento.preventDefault()
    const resultado = converterParaCentavos(valor)
    if (!resultado.valido) {
      setErro(resultado.erro)
      return
    }
    if (data === '') {
      setErro('Escolha uma data')
      return
    }
    const novo = {
      id: crypto.randomUUID(),
      descricao: descricao.trim(),
      valorCentavos: resultado.valorCentavos,
      data,
      categoria,
    }
    setGastos([...gastos, novo])
    setDescricao('')
    setValor('')
    setErro('')
  }

  const mesAtual = hoje().slice(0, 7)
  const totalMes = calcularTotal(filtrarPorMes(gastos, mesAtual))
  const ordenados = [...gastos].sort((a, b) => b.data.localeCompare(a.data))

  return (
    <main className="app">
      <h1>Controle de gastos</h1>

      <section className="total">
        <p>Total do mês ({formatarData(`${mesAtual}-01`).slice(3)})</p>
        <strong>{formatarReais(totalMes)}</strong>
      </section>

      <form onSubmit={adicionar} className="formulario">
        <h2>Novo gasto</h2>

        <label>
          Descrição (opcional)
          <input
            type="text"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </label>

        <label>
          Valor (R$)
          <input
            type="text"
            inputMode="decimal"
            placeholder="Ex.: 85.40"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
          />
        </label>
        <small>Use ponto, não vírgula. No máximo duas casas decimais.</small>

        <label>
          Data
          <input
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
          />
        </label>

        <label>
          Categoria
          <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        {erro && <p className="erro" role="alert">{erro}</p>}

        <button type="submit">Adicionar gasto</button>
      </form>

      <section>
        <h2>Seus gastos</h2>
        {ordenados.length === 0 ? (
          <p>Nenhum gasto cadastrado ainda.</p>
        ) : (
          <ul className="lista">
            {ordenados.map((g) => (
              <li key={g.id}>
                <div>
                  <span>{g.descricao || g.categoria}</span>
                  <small>
                    {g.categoria} · {formatarData(g.data)}
                  </small>
                </div>
                <strong>{formatarReais(g.valorCentavos)}</strong>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App