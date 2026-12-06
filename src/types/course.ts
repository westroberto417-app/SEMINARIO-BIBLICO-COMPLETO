export type NivelIcono = 'Eye' | 'BookOpen' | 'HeartPulse' | 'Church';

export type TipoRecurso =
  | 'documento'
  | 'video'
  | 'audio'
  | 'carpeta'
  | 'infografia'
  | 'diapositivas'
  | 'evaluacion';

export interface SeccionLeccion {
  titulo: string;
  contenido: string;
}

export interface Leccion {
  id: string;
  titulo: string;
  subtitulo: string;
  versiculo: string;
  ministro: string;
  introduccion: string;
  secciones: SeccionLeccion[];
  reflexion: string;
}

export interface Nivel {
  id: number;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  color: string;
  colorSolid: string;
  icono: NivelIcono;
  imagen: string;
  lecciones: Leccion[];
}

export interface Curso {
  titulo: string;
  subtitulo: string;
  descripcion: string;
  imagenHero: string;
  niveles: Nivel[];
}

export interface RecursoMultimedia {
  tipo: TipoRecurso;
  titulo: string;
  descripcion: string;
  url: string;
}

export interface EjemploPractico {
  titulo: string;
  contenido: string;
}

export interface EnriquecimientoLeccion {
  ejemplos?: EjemploPractico[];
  recursos?: RecursoMultimedia[];
}

export interface UltimaLeccion {
  nivelId: number;
  leccionId: string;
}

export interface ProgresoResumen {
  total: number;
  hechas: number;
  porcentaje: number;
}

export interface VoiceOption {
  voice: SpeechSynthesisVoice;
  label: string;
  isNatural: boolean;
  lang: string;
  priority: number;
}

export interface DonacionConfig {
  titulo: string;
  subtitulo: string;
  frasePrincipal: string;
  titular: string;
  alias: string;
  cvu: string;
  email: string;
  banco: string;
  cuitCuil: string;
  mercadoPagoLink: string;
  notaAgradecimiento: string;
  versiculo: string;
  versiculoCita: string;
}
