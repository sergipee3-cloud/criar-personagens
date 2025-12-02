
export interface DistinguishingFeature {
  name: string;
  details: string;
}

export interface TokenOptions {
  race: string;
  bodyType: string;
  gender: string;
  distinguishingFeatures: DistinguishingFeature[]; // Alterado para Array de Objetos
  description: string;
  style: 'classic' | 'sketch' | 'painted';
  pose: string;
  poseDetails: string;
  referenceImage?: string; // Novo campo: Base64 da imagem de referência
}

export interface TokenHistoryItem {
  id: string;
  image: string;
  timestamp: number;
  options: TokenOptions;
}

export interface GenerationState {
  isLoading: boolean;
  image: string | null; // Base64 string
  error: string | null;
  currentId: string | null; // ID of the currently displayed token
}

export const RACES = [
  'Humano', 'Elfo', 'Anão', 'Orc', 'Halfling', 'Gnomo', 'Tiefling', 'Draconato', 'Meio-Elfo', 'Meio-Orc', 'Goblin', 'Vampiro', 'Warforged'
];

export const BODY_TYPES = [
  'Atlético', 'Musculoso', 'Magro', 'Gordo', 'Definido', 'Robusto', 'Esbelto', 'Curvilíneo', 'Grande', 'Franzino'
];

export const POSES = [
  'Em pé (Padrão)',
  'Pronto para Combate',
  'Sentado',
  'Ajoelhado',
  'Agachado',
  'Deitado (Dormindo/Descansando)',
  'Caído (Ferido/Derrubado)',
  'Morto'
];

export const DISTINGUISHING_FEATURES = [
  'Cicatrizes',
  'Tapa-olho / Problema Ocular',
  'Membro Faltando (Amputado)',
  'Dente Faltando/Quebrado',
  'Tatuagens/Marcas',
  'Olhos Brilhantes/Mágicos',
  'Prótese (Mecânica/Madeira)',
  'Chifres',
  'Asas',
  'Cauda',
  'Bandagens',
  'Efeito Mágico no Corpo (Fogo/Gelo)'
];
