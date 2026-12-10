import type { JSX } from 'react';
import type { Project } from '../types';
import { ArtEventApp } from '../svg/ArtEventApp';
import { ArtSkullKing } from '../svg/ArtSkullKing';
import { ArtGymTracker } from '../svg/ArtGymTracker';
import { ArtHive } from '../svg/ArtHive';
import { ArtBrand }    from '../svg/ArtBrand';
import { ArtTiger }    from '../svg/ArtTiger';
import { ArtCampfire } from '../svg/ArtCampfire';
import { ArtSaltarin } from '../svg/ArtSaltarin';

export const PROJECTS: Project[] = [
  {
    idx: 0,
    num: '01',
    type: 'App · 2025',
    title: 'EVENTAPP',
    sub: 'Event Dashboard',
    desc: 'Plataforma para crear y gestionar eventos: invita participantes, personaliza ubicaciones con mapas interactivos y activa opciones premium.',
    tags: ['React', 'TypeScript', 'Redux Toolkit', 'Laravel', 'MySQL'],
    size: 'featured',
    url: 'https://eventos-app.vercel.app/',
    repoUrl: 'https://github.com/BernatDeveloper/eventos-app',
  },
  {
    idx: 2,
    num: '02',
    type: 'App · 2026',
    title: 'GYMTRACKER',
    sub: 'Workout Tracker',
    desc: 'Registra tus rutinas de entrenamiento, consulta el historial y controla tus récords personales. Funciona offline como PWA instalable.',
    tags: ['React', 'TypeScript', 'PWA', 'Claude'],
    size: 'medium',
    url: 'https://gym-tracker-pi-liart.vercel.app',
    repoUrl: 'https://github.com/BernatDeveloper/GymTracker',
  },
  {
    idx: 5,
    num: '03',
    type: 'App · 2026',
    title: 'HIVE',
    sub: 'Organización colaborativa en tiempo real',
    desc: 'App de organización colaborativa en tiempo real. Crea salas protegidas con contraseña y comparte calendario, listas, notas y marcadores con vista previa de enlaces, sin cuentas ni registro.',
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'SQLite', 'PWA', 'Claude'],
    size: 'medium',
    url: 'https://hive-virid.vercel.app/',
    repoUrl: 'https://github.com/BernatDeveloper/Hive',
  },
  {
    idx: 3,
    num: '04',
    type: 'Tool · 2023',
    title: 'ATLAS',
    sub: 'Data Visualization',
    desc: '3D financial market analysis engine with real-time streaming and drill-down analysis.',
    tags: ['Three.js', 'D3.js', 'Python'],
    size: 'small',
  },
  {
    idx: 1,
    num: '04',
    type: 'Game · 2024',
    title: 'SKULL KING',
    sub: 'Score Tracker',
    desc: 'Scorer para el juego de cartas Skull King. Calcula puntuaciones por ronda, lleva el historial de partidas y determina al ganador.',
    tags: ['React', 'TypeScript', 'Zustand', 'PWA'],
    size: 'square',
    url: 'https://skull-king-nu.vercel.app',
    repoUrl: 'https://github.com/BernatDeveloper/skull-king',
  },
  {
    idx: 8,
    num: '05',
    type: 'Game · 2026',
    title: 'SALTARÍN',
    sub: 'El primer salto',
    desc: 'Plataformas 2D de salto y dash: 8 mundos, 65 niveles, jefes y caras B. JavaScript puro con Canvas y Web Audio, instalable como PWA.',
    tags: ['JavaScript', 'PWA', 'Claude'],
    size: 'medium',
    url: 'https://saltarin-primer-salto.vercel.app/',
  },
  {
    idx: 4,
    num: '05',
    type: 'Infra · 2022',
    title: 'VOID',
    sub: 'API Gateway',
    desc: 'High-performance gateway. 1M+ daily requests with intelligent caching and zero-downtime deployments.',
    tags: ['Go', 'Redis', 'Docker'],
    size: 'small',
  },
  {
    idx: 7,
    num: '08',
    type: 'Service · 2021',
    title: 'CIPHER',
    sub: 'Auth Gateway',
    desc: 'Zero-trust authentication service handling 2M+ daily logins with adaptive multi-factor auth.',
    tags: ['Rust', 'PostgreSQL', 'OAuth2'],
    size: 'small',
  },
];

export const PROJECT_I18N_KEYS: Partial<Record<number, string>> = {
  0: 'EVENTAPP',
  1: 'SKULL KING',
  2: 'GYMTRACKER',
  5: 'HIVE',
  8: 'SALTARÍN',
};

export const ART_MAP: Record<number, () => JSX.Element> = {
  0: ArtEventApp,
  1: ArtSkullKing,
  2: ArtGymTracker,
  3: ArtBrand,
  4: ArtTiger,
  5: ArtHive,
  8: ArtSaltarin,
  7: ArtCampfire,
};
