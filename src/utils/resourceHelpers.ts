import {
  BookOpen,
  Church,
  ClipboardCheck,
  Eye,
  FileText,
  FolderOpen,
  Headphones,
  HeartPulse,
  Image as ImageIcon,
  Presentation,
  Video,
  type LucideIcon,
} from 'lucide-react';
import type { NivelIcono, TipoRecurso } from '../types/course';

export function getResourceIcon(tipo: TipoRecurso): LucideIcon {
  switch (tipo) {
    case 'audio':
      return Headphones;
    case 'video':
      return Video;
    case 'carpeta':
      return FolderOpen;
    case 'infografia':
      return ImageIcon;
    case 'diapositivas':
      return Presentation;
    case 'evaluacion':
      return ClipboardCheck;
    default:
      return FileText;
  }
}

export function getResourceLabel(tipo: TipoRecurso): string {
  switch (tipo) {
    case 'audio':
      return 'Audio conferencia';
    case 'video':
      return 'Video formativo';
    case 'carpeta':
      return 'Carpeta de materiales';
    case 'infografia':
      return 'Infografía';
    case 'diapositivas':
      return 'Presentación';
    case 'evaluacion':
      return 'Evaluación';
    default:
      return 'Documento PDF';
  }
}

export function getResourceFilterLabel(tipo: TipoRecurso): string {
  switch (tipo) {
    case 'audio':
      return 'Audios';
    case 'video':
      return 'Videos';
    case 'carpeta':
      return 'Carpetas';
    case 'infografia':
      return 'Infografías';
    case 'diapositivas':
      return 'Diapositivas';
    case 'evaluacion':
      return 'Evaluaciones';
    default:
      return 'Documentos';
  }
}

export function getNivelIcon(icono: NivelIcono): LucideIcon {
  switch (icono) {
    case 'Eye':
      return Eye;
    case 'HeartPulse':
      return HeartPulse;
    case 'Church':
      return Church;
    default:
      return BookOpen;
  }
}
