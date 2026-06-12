import { useMemo, useRef, useState, useCallback } from 'react'
import { secciones } from './data.js'

// Letra inicial "real" de una pregunta (primer carácter alfabético, en mayúscula).
function letraInicial(texto) {
  const m = texto.match(/[a-zñáéíóú]/i)
  return m ? m[0].toUpperCase() : '#'
}

// Lista plana de preguntas (con su sección) en el orden en que se muestran.
function aplanar() {
  const out = []
  secciones.forEach((sec, si) => {
    sec.preguntas.forEach((p) => {
      out.push({ ...p, seccion: sec.titulo, seccionIdx: si, letra: letraInicial(p.text) })
    })
  })
  return out
}

export default function App() {
  const [tab, setTab] = useState('sinAbrir') // 'sinAbrir' | 'abiertas'
  const [abierta, setAbierta] = useState(null) // n de la pregunta abierta
  const [visitadas, setVisitadas] = useState(() => new Set()) // ya abiertas alguna vez
  const [letraActiva, setLetraActiva] = useState(null)
  const [filtroLetra, setFiltroLetra] = useState(null) // filtra solo preguntas con esa letra
  const [burbuja, setBurbuja] = useState(null) // letra mostrada en la burbuja al arrastrar
  // Secciones marcadas como visibles en la vista principal (por defecto: todas).
  const [seccionesVisibles, setSeccionesVisibles] = useState(
    () => new Set(secciones.map((s) => s.titulo)),
  )
  const [menuAbierto, setMenuAbierto] = useState(false) // panel de secciones
  const refs = useRef({}) // n -> elemento DOM
  const arrastrando = useRef(false)

  const planas = useMemo(aplanar, [])

  // Secciones ordenadas alfabéticamente para el selector.
  const seccionesOrdenadas = useMemo(
    () =>
      [...secciones].sort((a, b) => a.titulo.localeCompare(b.titulo, 'es')),
    [],
  )

  // Condición base de pertenencia a la pestaña activa.
  const enTabBase = useCallback(
    (p) => (tab === 'sinAbrir' ? !visitadas.has(p.n) : visitadas.has(p.n)),
    [tab, visitadas],
  )

  // Para mostrar: en "Sin abrir" mantenemos visible la que acabas de abrir
  // (para que alcances a leer la respuesta) hasta que abras otra o la cierres.
  const enTabVista = useCallback(
    (p) =>
      tab === 'sinAbrir'
        ? !visitadas.has(p.n) || abierta === p.n
        : visitadas.has(p.n),
    [tab, visitadas, abierta],
  )

  const totalSinAbrir = planas.length - visitadas.size
  const totalAbiertas = visitadas.size

  // Letras presentes en la pestaña activa, ordenadas alfabéticamente.
  const letras = useMemo(() => {
    const set = new Set(planas.filter(enTabBase).map((p) => p.letra))
    return [...set].sort((a, b) => a.localeCompare(b, 'es'))
  }, [planas, enTabBase])

  // Primera pregunta de cada letra dentro de la pestaña (destino del salto).
  const primeraPorLetra = useMemo(() => {
    const map = {}
    for (const p of planas) {
      if (enTabBase(p) && !(p.letra in map)) map[p.letra] = p.n
    }
    return map
  }, [planas, enTabBase])

  const cambiarTab = (t) => {
    setTab(t)
    setFiltroLetra(null)
    setLetraActiva(null)
  }

  const irALetra = useCallback(
    (letra) => {
      const n = primeraPorLetra[letra]
      if (n == null) return
      const el = refs.current[n]
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      setLetraActiva(letra)
    },
    [primeraPorLetra],
  )

  const toggleSeccion = (titulo) => {
    setSeccionesVisibles((prev) => {
      const next = new Set(prev)
      if (next.has(titulo)) next.delete(titulo)
      else next.add(titulo)
      return next
    })
  }

  const todasVisibles = seccionesVisibles.size === secciones.length

  const toggle = (n) => {
    setAbierta((prev) => (prev === n ? null : n))
    setVisitadas((prev) => {
      if (prev.has(n)) return prev
      const next = new Set(prev)
      next.add(n)
      return next
    })
  }

  // ----- Soporte de arrastre sobre el índice (estilo contactos iOS) -----
  const letraDesdeEvento = (clientY, contenedor) => {
    const hijos = [...contenedor.querySelectorAll('[data-letra]')]
    for (const h of hijos) {
      const r = h.getBoundingClientRect()
      if (clientY >= r.top && clientY <= r.bottom) return h.dataset.letra
    }
    // Si está por encima/por debajo, usa el extremo más cercano.
    if (hijos.length) {
      const first = hijos[0].getBoundingClientRect()
      if (clientY < first.top) return hijos[0].dataset.letra
      return hijos[hijos.length - 1].dataset.letra
    }
    return null
  }

  const onPointerMove = (e) => {
    if (!arrastrando.current) return
    const cont = e.currentTarget
    const letra = letraDesdeEvento(e.clientY, cont)
    if (letra && letra !== burbuja) {
      setBurbuja(letra)
      irALetra(letra)
    }
  }

  const onPointerDown = (e) => {
    arrastrando.current = true
    e.currentTarget.setPointerCapture?.(e.pointerId)
    const letra = letraDesdeEvento(e.clientY, e.currentTarget)
    if (letra) {
      setBurbuja(letra)
      irALetra(letra)
    }
  }

  const onPointerUp = () => {
    arrastrando.current = false
    setBurbuja(null)
  }

  return (
    <div className="layout">
      {/* Índice de salto (lado izquierdo): salta a la primera coincidencia */}
      <aside className="barra-izquierda">
        <nav
          className="indice"
          aria-label="Ir a la letra"
          onPointerMove={onPointerMove}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
        >
          {burbuja && <div className="burbuja burbuja-izq">{burbuja}</div>}
          <span className="indice-cap">Ir a</span>
          {letras.map((l) => (
            <button
              key={l}
              type="button"
              data-letra={l}
              className={`indice-letra ${letraActiva === l ? 'activa' : ''}`}
              onClick={() => irALetra(l)}
            >
              {l}
            </button>
          ))}
        </nav>
      </aside>

      <main className="contenido">
        <header className="cabecera">
          <h1>Revisión de Preguntas</h1>
          <p>Haz clic en cualquier pregunta para ver explicaciones detalladas.</p>
        </header>

        <div className="tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'sinAbrir'}
            className={`tab ${tab === 'sinAbrir' ? 'activa' : ''}`}
            onClick={() => cambiarTab('sinAbrir')}
          >
            Sin abrir <span className="tab-count">{totalSinAbrir}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'abiertas'}
            className={`tab ${tab === 'abiertas' ? 'activa' : ''}`}
            onClick={() => cambiarTab('abiertas')}
          >
            Abiertas <span className="tab-count">{totalAbiertas}</span>
          </button>
        </div>

        {/* Selector desplegable de secciones visibles en la vista principal */}
        <div className="secciones-menu">
          <button
            type="button"
            className={`secciones-toggle ${menuAbierto ? 'abierto' : ''}`}
            aria-expanded={menuAbierto}
            onClick={() => setMenuAbierto((v) => !v)}
          >
            <span className="secciones-toggle-icono" aria-hidden>
              ☰
            </span>
            <span className="secciones-toggle-texto">Secciones</span>
            <span className="secciones-toggle-conteo">
              {seccionesVisibles.size}/{secciones.length}
            </span>
            <span className="secciones-toggle-chevron" aria-hidden>
              ▾
            </span>
          </button>

          {menuAbierto && (
            <>
              <div
                className="secciones-backdrop"
                onClick={() => setMenuAbierto(false)}
              />
              <div
                className="secciones-panel"
                role="group"
                aria-label="Secciones visibles"
              >
                <button
                  type="button"
                  className="panel-item panel-todas"
                  onClick={() =>
                    setSeccionesVisibles(
                      todasVisibles
                        ? new Set()
                        : new Set(secciones.map((s) => s.titulo)),
                    )
                  }
                >
                  {todasVisibles ? 'Ocultar todas' : 'Mostrar todas'}
                </button>
                {seccionesOrdenadas.map((sec) => {
                  const activa = seccionesVisibles.has(sec.titulo)
                  return (
                    <button
                      key={sec.titulo}
                      type="button"
                      className={`panel-item ${activa ? 'activa' : ''}`}
                      aria-pressed={activa}
                      onClick={() => toggleSeccion(sec.titulo)}
                    >
                      <span className="panel-check" aria-hidden>
                        {activa ? '✓' : ''}
                      </span>
                      <span className="panel-titulo">{sec.titulo}</span>
                    </button>
                  )
                })}
              </div>
            </>
          )}
        </div>

        {secciones.map((sec) => {
          if (!seccionesVisibles.has(sec.titulo)) return null
          const preguntas = sec.preguntas.filter(
            (p) =>
              enTabVista(p) &&
              (!filtroLetra || letraInicial(p.text) === filtroLetra),
          )
          if (preguntas.length === 0) return null
          return (
          <section key={sec.titulo} className="seccion">
            <h2 className="seccion-titulo">{sec.titulo}</h2>
            <div className="lista">
              {preguntas.map((p) => {
                const open = abierta === p.n
                const visitada = visitadas.has(p.n)
                return (
                  <article
                    key={p.n}
                    ref={(el) => (refs.current[p.n] = el)}
                    className={`item ${open ? 'abierto' : ''} ${
                      visitada ? 'visitada' : ''
                    }`}
                  >
                    <button
                      type="button"
                      className="item-cabecera"
                      onClick={() => toggle(p.n)}
                      aria-expanded={open}
                    >
                      <span className="icono">{open ? '−' : '—'}</span>
                      <span className="num">{p.n}.</span>
                      <span className="pregunta">{p.text}</span>
                    </button>
                    {open && (
                      <div className="item-cuerpo">
                        <p className="respuesta-label">
                          Respuesta correcta ({p.opcion}):
                        </p>
                        <p className="respuesta-texto">{p.respuesta}</p>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
          )
        })}

        {!planas.some(
          (p) =>
            enTabVista(p) &&
            seccionesVisibles.has(p.seccion) &&
            (!filtroLetra || letraInicial(p.text) === filtroLetra),
        ) && (
          <p className="sin-resultados">
            {seccionesVisibles.size === 0
              ? 'No hay secciones seleccionadas. Marca al menos una arriba para ver preguntas.'
              : filtroLetra
              ? `No hay preguntas que empiecen con «${filtroLetra}» en esta pestaña.`
              : tab === 'sinAbrir'
                ? '¡Has abierto todas las preguntas! 🎉'
                : 'Aún no has abierto ninguna pregunta. Abre alguna en «Sin abrir» y aparecerá aquí.'}
          </p>
        )}
      </main>

      {/* Barra derecha: índice de filtro */}
      <aside className="barra-derecha">
        {/* Índice de filtro: muestra solo las preguntas con esa letra */}
        <nav className="indice indice-filtro" aria-label="Filtrar por letra">
          <span className="indice-cap">Filtrar</span>
          {letras.map((l) => (
            <button
              key={l}
              type="button"
              className={`indice-letra ${filtroLetra === l ? 'activa' : ''}`}
              onClick={() => setFiltroLetra((prev) => (prev === l ? null : l))}
            >
              {l}
            </button>
          ))}
          <button
            type="button"
            className="indice-limpiar"
            onClick={() => setFiltroLetra(null)}
            disabled={!filtroLetra}
            title="Mostrar todas las preguntas"
          >
            Limpiar
          </button>
        </nav>
      </aside>
    </div>
  )
}
