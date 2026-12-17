
import { useState, type FormEvent } from "react";

import type {
  Tarea,
  Prioridad,
  FiltroEstado,
  FiltroPrioridad,
} from "./types/tarea";

import { useTareas } from "./hooks/useTareas";
import { PRIORIDADES } from "./utils/tareas";

import "./App.css";

function App() {
  const {
    tareas,
    tareasFiltradas,
    estadisticas,
    busqueda,
    setBusqueda,
    filtroEstado,
    setFiltroEstado,
    filtroPrioridad,
    setFiltroPrioridad,
    agregar,
    editar,
    eliminar,
    alternar,
    limpiarFiltros,
  } = useTareas();

  const [titulo, setTitulo] = useState("");
  const [prioridad, setPrioridad] =
    useState<Prioridad>("Medium");

  const [errorCrear, setErrorCrear] =
    useState<string | null>(null);

  const [editandoId, setEditandoId] =
    useState<number | null>(null);

  const [tituloEditado, setTituloEditado] =
    useState("");

  const [prioridadEditada, setPrioridadEditada] =
    useState<Prioridad>("Medium");

  const [errorEditar, setErrorEditar] =
    useState<string | null>(null);

  const handleCrear = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const error = agregar(titulo, prioridad);

    setErrorCrear(error);

    if (!error) {
      setTitulo("");
      setPrioridad("Medium");
    }
  };

  const iniciarEdicion = (tarea: Tarea) => {
    setEditandoId(tarea.id);
    setTituloEditado(tarea.titulo);
    setPrioridadEditada(tarea.prioridad);
    setErrorEditar(null);
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setTituloEditado("");
    setErrorEditar(null);
  };

  const guardarEdicion = (
    e: FormEvent<HTMLFormElement>,
    id: number
  ) => {
    e.preventDefault();

    const error = editar(
      id,
      tituloEditado,
      prioridadEditada
    );

    setErrorEditar(error);

    if (!error) cancelarEdicion();
  };

  const handleEliminar = (id: number) => {
    eliminar(id);

    if (editandoId === id) {
      cancelarEdicion();
    }
  };

  return (
    <main className="app">
      <header className="encabezado">
        <div className="logo">✓</div>

        <div>
          <h1>Task Manager</h1>
          <p>Organiza y administra tus tareas</p>
        </div>

        <span className="indicador-local">
          <span className="punto-local" />
          Local
        </span>
      </header>

      {/* Estadísticas */}
      <section
        className="estadisticas"
        aria-label="Estadísticas de tareas"
      >
        <article className="tarjeta-stat stat-total">
          <strong>Total de tareas</strong>
          <span>{estadisticas.total}</span>
          <small>Tareas registradas</small>
        </article>

        <article className="tarjeta-stat stat-completadas">
          <strong>Completadas</strong>
          <span>{estadisticas.completadas}</span>
          <small>Tareas finalizadas</small>
        </article>

        <article className="tarjeta-stat stat-pendientes">
          <strong>Pendientes</strong>
          <span>{estadisticas.pendientes}</span>
          <small>Por completar</small>
        </article>

        <article className="tarjeta-stat stat-avance">
          <strong>Progreso</strong>
          <span>{estadisticas.porcentajeCompletado}%</span>
          <small>Avance general</small>
        </article>
      </section>

      {/* Progreso */}
      <section className="panel">
        <div className="cabecera-panel">
          <h2>Progreso de tareas</h2>

          <span className="texto-progreso">
            {estadisticas.porcentajeCompletado}%
          </span>
        </div>

        <div
          className="barra-progreso"
          role="progressbar"
          aria-label="Progreso de tareas"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={estadisticas.porcentajeCompletado}
        >
          <div
            className="barra-progreso-valor"
            style={{
              width: `${estadisticas.porcentajeCompletado}%`,
            }}
          />
        </div>

        <div className="resumen-prioridades">
          {PRIORIDADES.map((item) => (
            <span
              key={item}
              className={`resumen-${item.toLowerCase()}`}
            >
              ● {item}: {estadisticas.porPrioridad[item]}
            </span>
          ))}
        </div>
      </section>

      {/* Crear tarea */}
      <section className="panel" aria-label="Crear tarea">
        <h2>Nueva tarea</h2>

        <form
          className="form-crear"
          onSubmit={handleCrear}
          noValidate
        >
          <div className="campo campo-titulo">
            <label htmlFor="titulo-tarea">
              Nombre de la tarea
            </label>

            <input
              id="titulo-tarea"
              type="text"
              placeholder="Escribe una nueva tarea..."
              value={titulo}
              aria-invalid={Boolean(errorCrear)}
              aria-describedby={
                errorCrear ? "error-crear" : undefined
              }
              onChange={(e) => {
                setTitulo(e.target.value);
                setErrorCrear(null);
              }}
            />
          </div>

          <div className="campo">
            <label htmlFor="prioridad-tarea">
              Prioridad
            </label>

            <select
              id="prioridad-tarea"
              value={prioridad}
              onChange={(e) =>
                setPrioridad(e.target.value as Prioridad)
              }
            >
              {PRIORIDADES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn-primario">
            + Agregar tarea
          </button>

          {errorCrear && (
            <p
              id="error-crear"
              className="mensaje-error"
              role="alert"
            >
              {errorCrear}
            </p>
          )}
        </form>
      </section>

      {/* Lista y filtros */}
      <section className="panel" aria-label="Lista de tareas">
        <div className="cabecera-panel">
          <h2>Mis tareas</h2>

          <span className="contador-tareas">
            {tareasFiltradas.length} de {tareas.length}
          </span>
        </div>

        <div className="filtros">
          <div className="campo campo-titulo">
            <label htmlFor="buscar-tarea">Buscar</label>

            <input
              id="buscar-tarea"
              type="search"
              placeholder="Buscar por nombre..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          <div className="campo">
            <label htmlFor="filtro-estado">Estado</label>

            <select
              id="filtro-estado"
              value={filtroEstado}
              onChange={(e) =>
                setFiltroEstado(
                  e.target.value as FiltroEstado
                )
              }
            >
              <option value="all">Todos</option>
              <option value="pending">Pendientes</option>
              <option value="completed">Completadas</option>
            </select>
          </div>

          <div className="campo">
            <label htmlFor="filtro-prioridad">
              Prioridad
            </label>

            <select
              id="filtro-prioridad"
              value={filtroPrioridad}
              onChange={(e) =>
                setFiltroPrioridad(
                  e.target.value as FiltroPrioridad
                )
              }
            >
              <option value="all">Todas</option>

              {PRIORIDADES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="btn-secundario"
            onClick={limpiarFiltros}
          >
            Limpiar
          </button>
        </div>

        {tareasFiltradas.length === 0 ? (
          <div className="sin-resultados">
            <span className="icono-vacio">☷</span>

            <h3>No hay tareas</h3>

            <p>
              {tareas.length === 0
                ? "Agrega una tarea para comenzar."
                : "No hay tareas que coincidan con los filtros."}
            </p>
          </div>
        ) : (
          <ul className="lista-tareas">
            {tareasFiltradas.map((tarea) => (
              <li
                key={tarea.id}
                className={[
                  "item-tarea",
                  `prioridad-${tarea.prioridad.toLowerCase()}`,
                  tarea.completada ? "completada" : "",
                ].join(" ")}
              >
                {editandoId === tarea.id ? (
                  <form
                    className="form-editar"
                    onSubmit={(e) =>
                      guardarEdicion(e, tarea.id)
                    }
                    noValidate
                  >
                    <div className="campo campo-titulo">
                      <label htmlFor={`editar-${tarea.id}`}>
                        Nombre
                      </label>

                      <input
                        id={`editar-${tarea.id}`}
                        type="text"
                        value={tituloEditado}
                        aria-invalid={Boolean(errorEditar)}
                        aria-describedby={
                          errorEditar
                            ? `error-editar-${tarea.id}`
                            : undefined
                        }
                        onChange={(e) => {
                          setTituloEditado(e.target.value);
                          setErrorEditar(null);
                        }}
                      />
                    </div>

                    <div className="campo">
                      <label htmlFor={`prioridad-${tarea.id}`}>
                        Prioridad
                      </label>

                      <select
                        id={`prioridad-${tarea.id}`}
                        value={prioridadEditada}
                        onChange={(e) =>
                          setPrioridadEditada(
                            e.target.value as Prioridad
                          )
                        }
                      >
                        {PRIORIDADES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="btn-primario"
                    >
                      Guardar
                    </button>

                    <button
                      type="button"
                      className="btn-secundario"
                      onClick={cancelarEdicion}
                    >
                      Cancelar
                    </button>

                    {errorEditar && (
                      <p
                        id={`error-editar-${tarea.id}`}
                        className="mensaje-error"
                        role="alert"
                      >
                        {errorEditar}
                      </p>
                    )}
                  </form>
                ) : (
                  <div className="contenido-tarea">
                    <label className="check-tarea">
                      <input
                        type="checkbox"
                        checked={tarea.completada}
                        onChange={() => alternar(tarea.id)}
                      />

                      <span className="titulo-tarea">
                        {tarea.titulo}
                      </span>
                    </label>

                    <div className="acciones-tarea">
                      <span className="badge-prioridad">
                        {tarea.prioridad}
                      </span>

                      <button
                        type="button"
                        className="btn-secundario"
                        aria-label={`Editar ${tarea.titulo}`}
                        onClick={() => iniciarEdicion(tarea)}
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        className="btn-peligro"
                        aria-label={`Eliminar ${tarea.titulo}`}
                        onClick={() => handleEliminar(tarea.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
