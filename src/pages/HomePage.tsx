import {
  BookOpen,
  CheckCircle2,
  Church,
  Compass,
  Heart,
  RotateCcw,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AudioPlayerButton } from '../components/AudioPlayerButton';
import { HeroSection } from '../components/HeroSection';
import { IntroResources } from '../components/IntroResources';
import { LevelCard } from '../components/LevelCard';
import { LevelsTabs3D } from '../components/LevelsTabs3D';
import { ResetProgressModal } from '../components/ResetProgressModal';
import { useProgress } from '../context/ProgressContext';
import { CURSO_DATA } from '../data/courseData';
import { RECURSOS_GENERALES, RECURSOS_POR_NIVEL } from '../data/resourcesData';

const AUTHORS_TEXT =
  'Los pastores Esteban West y Jorgelina González como educadores, consejeros y comunicadores presentan este material de estudio bíblico; desde la experiencia propia y extrayendo información de diferentes expertos y maestros cristianos de renombre (como Armando Alducín, Bernardo Stamateas, Derek Prince, Charles Spurgeon, Billy Graham, Dante Gebel, John MacArthur y otros), han compilado en este curso los temas más fundamentales que todo cristiano comprometido con Dios tendría que saber, como también el abordaje bíblico y psicológico necesario para encarar el tema del servicio a Dios desde una perspectiva de sanidad integral.';

const ORIGINAL_FOUR_SECTIONS = [
  {
    id: 1,
    Icon: Compass,
    titulo: '1. Despertar y Discernimiento',
    descripcion:
      'Desmantelamos las ideologías, filosofías engañosas y sistemas mundiales que sutilmente han moldeado los patrones de vida del ser humano.',
    cardBg: 'bg-[#e3effa]',
    border: 'border-[#b8d7f2]',
    bevel: '#7db8eb',
    iconBox: 'bg-[#cbe3f7] text-sky-800',
  },
  {
    id: 2,
    Icon: BookOpen,
    titulo: '2. El Plan de Salvación',
    descripcion:
      'Comprendemos el rescate divino en Cristo, los fundamentos históricos de la fe bíblica y el rompimiento de paradigmas y fanatismos religiosos.',
    cardBg: 'bg-[#fdf0de]',
    border: 'border-[#f6d5a4]',
    bevel: '#eab364',
    iconBox: 'bg-[#f9e2bf] text-amber-900',
  },
  {
    id: 3,
    Icon: Heart,
    titulo: '3. Sanidad y Restauración',
    descripcion:
      'Abordamos la salud integral del alma: autoestima sana, resolución de conflictos, resiliencia y madurez emocional bajo la guía del Espíritu Santo.',
    cardBg: 'bg-[#e1f5eb]',
    border: 'border-[#b8e7ce]',
    bevel: '#6ec99b',
    iconBox: 'bg-[#c8edd7] text-emerald-900',
  },
  {
    id: 4,
    Icon: Church,
    titulo: '4. La Biblia y el Ministerio',
    descripcion:
      'Profundizamos en las Escrituras, los dones espirituales y el llamado ministerial para servir con excelencia y liderar con propósito en el Reino.',
    cardBg: 'bg-[#eee6fc]',
    border: 'border-[#d8c5f8]',
    bevel: '#b18df2',
    iconBox: 'bg-[#ded0fa] text-purple-900',
  },
];

export function HomePage() {
  const { progresoTotal, reiniciarProgreso } = useProgress();
  const { total, hechas, porcentaje } = progresoTotal();
  const [resetOpen, setResetOpen] = useState(false);

  const totalRecursos =
    RECURSOS_GENERALES.length +
    Object.values(RECURSOS_POR_NIVEL).reduce((acc, list) => acc + list.length, 0);

  return (
    <div>
      {/* 1. Original Hero with upgraded typography, icons, 3D button & PWA install */}
      <HeroSection
        curso={CURSO_DATA}
        totalLecciones={total}
        totalRecursos={totalRecursos}
      />

      {/* 2. Palabras de los Autores (original order & icon box, upgraded 3D panel) */}
      <section className="border-b border-slate-200/80 bg-white/85 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="panel-3d rounded-3xl p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 shadow-xs ring-1 ring-indigo-100">
                <Users className="h-7 w-7" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-amber-800">
                    Palabras de los Autores
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-500 font-medium">
                    Seminario Ministerial
                  </span>
                </div>

                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-heading text-2xl sm:text-4xl font-bold text-slate-900">
                    Presentación del Programa Formativo
                  </h2>
                  <AudioPlayerButton
                    id="palabras-autores-home"
                    title="Palabras de los Autores: Pastores Esteban West y Jorgelina González"
                    text={AUTHORS_TEXT}
                    compact
                  />
                </div>

                <p className="mt-4 text-base leading-[1.8] text-slate-700">
                  Los pastores{' '}
                  <strong className="font-semibold text-slate-900">
                    Esteban West
                  </strong>{' '}
                  y{' '}
                  <strong className="font-semibold text-slate-900">
                    Jorgelina González
                  </strong>{' '}
                  como educadores, consejeros y comunicadores presentan este material
                  de estudio bíblico; desde la experiencia propia y extrayendo
                  información de diferentes expertos y maestros cristianos de
                  renombre (como Armando Alducín, Bernardo Stamateas, Derek Prince,
                  Charles Spurgeon, Billy Graham, Dante Gebel, John MacArthur y
                  otros), han compilado en este curso los temas más fundamentales que
                  todo cristiano comprometido con Dios tendría que saber, como
                  también el abordaje bíblico y psicológico necesario para encarar el
                  tema del servicio a Dios desde una perspectiva de sanidad integral.
                </p>

                <div className="mt-6 pt-5 border-t border-slate-200/70 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-slate-700">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    Formación teológica sólida
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    Sanidad emocional y relacional
                  </span>
                  <span className="inline-flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    Servicio y ministerio efectivo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Materiales de Introducción (exact original position before levels) */}
      <div className="border-b border-slate-300/70">
        <IntroResources />
      </div>

      {/* 4. Interactive 3D Colored Tabs for the 4 Levels */}
      <section
        id="niveles"
        className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 sm:pt-16 pb-10"
      >
        {hechas > 0 && (
          <div className="card-3d mb-10 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 font-mono text-sm font-bold tabular-nums ring-1 ring-emerald-200">
                {porcentaje}%
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Tu avance global en el seminario
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                  {hechas} de {total} lecciones completadas
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full sm:w-auto">
              <div className="w-full sm:w-56 h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${porcentaje}%` }}
                />
              </div>
              <button
                type="button"
                onClick={() => setResetOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reiniciar recorrido</span>
              </button>
            </div>
          </div>
        )}

        <LevelsTabs3D niveles={CURSO_DATA.niveles} />
      </section>

      {/* 5. Complete 4-Module Overview Cards showing EVERY module's "Temas fundamentales" at a glance (identical to original app!) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-4 pb-16 sm:pb-20">
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-slate-900">
            Temario Completo por Módulo
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Visualiza de un vistazo todos los temas fundamentales de cada nivel y
            accede directamente a la lección que desees estudiar.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {CURSO_DATA.niveles.map((nivel) => (
            <LevelCard key={nivel.id} nivel={nivel} />
          ))}
        </div>
      </section>

      {/* 6. Original "Las 4 Secciones del Curso" pastel cards upgraded with 3D bevels */}
      <section className="border-t border-slate-300/80 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mb-9 text-center max-w-2xl mx-auto">
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-slate-900">
              Las 4 Secciones del Curso
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Un recorrido formativo completo para transformar el entendimiento, el
              alma y el servicio cristiano.
            </p>
          </div>

          <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ORIGINAL_FOUR_SECTIONS.map((sec) => {
              const Icon = sec.Icon;
              return (
                <Link
                  key={sec.id}
                  to={`/nivel/${sec.id}`}
                  style={{
                    borderBottomWidth: '4px',
                    borderBottomColor: sec.bevel,
                    boxShadow:
                      'inset 0 1px 0 rgba(255,255,255,0.85), 0 10px 22px -12px rgba(15,23,42,0.16)',
                  }}
                  className={`block rounded-2xl border p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${sec.cardBg} ${sec.border}`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl mb-4 shadow-xs ${sec.iconBox}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                    {sec.titulo}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-700">
                    {sec.descripcion}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <ResetProgressModal
        isOpen={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={reiniciarProgreso}
        leccionesCompletadas={hechas}
      />
    </div>
  );
}
