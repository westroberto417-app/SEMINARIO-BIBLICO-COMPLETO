import { CheckCircle2, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import type { Nivel } from '../types/course';
import { getLevelTheme } from '../utils/levelThemes';
import { getNivelIcon } from '../utils/resourceHelpers';
import { AudioPlayerButton } from './AudioPlayerButton';

interface LevelCardProps {
  nivel: Nivel;
}

export function LevelCard({ nivel }: LevelCardProps) {
  const { progresoNivel, estaCompletada } = useProgress();
  const { total, hechas, porcentaje } = progresoNivel(nivel);
  const completed = porcentaje === 100;
  const Icon = getNivelIcon(nivel.icono);
  const theme = getLevelTheme(nivel.id);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      style={{
        borderTop: `4px solid ${theme.solid}`,
        borderBottom: `5px solid ${theme.bevel}`,
      }}
      className="card-3d card-3d-interactive flex h-full flex-col overflow-hidden rounded-[1.75rem]"
    >
      {/* Original-faithful cover image with floating white icon square + inline TTS button */}
      <div className="group relative h-60 overflow-hidden bg-slate-900">
        <Link to={`/nivel/${nivel.id}`} className="block h-full w-full">
          {!imgFailed ? (
            <img
              src={nivel.imagen}
              alt={`Nivel ${nivel.id}: ${nivel.titulo}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div
              style={{ background: theme.gradient }}
              className="flex h-full w-full items-center justify-center"
            >
              <Icon className="h-14 w-14 text-white/40" />
            </div>
          )}
          <div
            className={`absolute inset-0 bg-gradient-to-t ${nivel.color} opacity-65 mix-blend-multiply`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/40 to-slate-900/20" />
        </Link>

        {/* Top-left floating white icon tile (original signature motif) */}
        <div
          className="absolute top-5 left-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-white p-3 shadow-lg pointer-events-none"
          style={{ borderBottom: `3px solid ${theme.inactiveBorder}` }}
        >
          <Icon className="h-7 w-7" style={{ color: theme.softText }} />
        </div>

        {/* Top-right inline Audio button + Nivel label */}
        <div className="absolute top-5 right-5 flex items-center gap-2 z-10">
          <AudioPlayerButton
            id={`level-card-audio-${nivel.id}`}
            title={`Capítulo ${nivel.id}: ${nivel.titulo}`}
            text={`Nivel ${nivel.id}: ${nivel.titulo}. ${nivel.subtitulo}. ${nivel.descripcion}`}
            compact
            variant="dark"
          />
          <span className="text-xs font-semibold text-white/95 drop-shadow-sm pl-1">
            Nivel {nivel.id}
          </span>
        </div>

        {/* Bottom title & subtitle */}
        <Link
          to={`/nivel/${nivel.id}`}
          className="absolute bottom-5 left-5 right-5 block"
        >
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white drop-shadow-sm leading-tight">
            {nivel.titulo}
          </h3>
          <p className="mt-1 font-scripture text-base sm:text-lg text-white/95 leading-snug line-clamp-2">
            {nivel.subtitulo}
          </p>
        </Link>
      </div>

      {/* Original-faithful "Temas fundamentales" clickable lesson list */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h4 className="text-xs font-bold tracking-wider text-slate-500 mb-4">
            Temas fundamentales
          </h4>
          <ul className="space-y-2.5">
            {nivel.lecciones.map((leccion) => {
              const done = estaCompletada(leccion.id);
              return (
                <li key={leccion.id}>
                  <Link
                    to={`/nivel/${nivel.id}/leccion/${leccion.id}`}
                    className="group/item flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 hover:text-slate-950 transition-colors leading-snug"
                  >
                    {done ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <span
                        className="mt-2 h-2 w-2 shrink-0 rounded-full transition-transform group-hover/item:scale-125"
                        style={{ backgroundColor: theme.solid }}
                      />
                    )}
                    <span
                      className={`transition-colors group-hover/item:font-medium ${
                        done ? 'text-slate-600' : 'text-slate-800'
                      }`}
                    >
                      {leccion.titulo}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Footer progress bar & Explorar link */}
        <div className="mt-8 pt-5 border-t border-slate-200/80">
          <div className="flex items-center justify-between text-sm mb-2 font-medium">
            <span className="text-slate-500">Progreso</span>
            <span className="font-mono text-slate-800 font-bold tabular-nums">
              {porcentaje}%
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${porcentaje}%`,
                backgroundColor: completed ? '#059669' : theme.solid,
              }}
            />
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
              {hechas} / {total} lecciones
            </span>
            <Link
              to={`/nivel/${nivel.id}`}
              className="inline-flex items-center gap-1 text-sm sm:text-base font-bold transition-all hover:gap-1.5"
              style={{ color: theme.softText }}
            >
              <span>Explorar nivel</span>
              <ChevronRight className="h-4 w-4 stroke-[2.5]" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
