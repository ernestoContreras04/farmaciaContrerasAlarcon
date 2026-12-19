// Accent- and case-insensitive text matching ("proteccion" finds "Protección").
export const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Key that ignores case, accents and trailing dots: "Prodeco Pharma." and "Prodeco Pharma" are one brand.
export const facetKey = (s: string) => fold(s).replace(/[.\s]+$/, '').trim();
export const facetLabel = (s: string) => s.replace(/[.\s]+$/, '').trim();

// Two-level catalogue: family -> subcategory -> raw labels found in the product data.
// Shop-style tree (brands are a separate filter). Products can also carry their own
// `familia` / `subcategoria` fields, which win over this table; labels missing here
// land in OTHER_FAMILY under their own name so nothing disappears.
const TREE: Record<string, Record<string, string[]>> = {
  'Cara y piel': {
    'Cremas faciales': [
      'Crema', 'Crema facial', 'Crema de día', 'Crema de día hidratación', 'Crema día', 'Crema de noche',
      'Crema hidratación', 'Crema hidratante', 'Crema nutritiva', 'Crema granos',
    ],
    'Antiedad y antimanchas': [
      'Crema antiedad', 'Crema antimanchas', 'Crema reafirmante', 'Esencia antimanchas',
      'Sérum antiedad', 'Sérum antimanchas', 'Sérum firmeza',
    ],
    'Sérums': ['Sérum', 'Sérum, ampollas', 'Sérum Hidratación'],
    'Contorno de ojos': ['Contorno de ojos', 'Contorno de ojos reafirmante', 'Antiojeras'],
    'Limpieza y desmaquillado': [
      'Aceite Limpiador', 'Bálsamo desmaquillante', 'Bálsamo limpiador', 'Crema limpiadora', 'Desmaquillante',
      'Espuma limpiadora', 'Gel espuma', 'Gel espumoso', 'Gel espumoso limpiador', 'Gelatina Limpiadora',
      'Limpieza facial', 'Caudalie',
    ],
    'Exfoliantes y mascarillas': ['Exfoliante', 'Mascarilla facial'],
    Labios: ['Barra de labios', 'Labial'],
  },
  'Protección solar': {
    'Protectores solares': ['Protector solar', 'Protección solar', 'Bálsamo protector'],
  },
  'Higiene bucal': {
    'Cepillos de dientes': ['Cepillo de dientes', 'Cepillo dental'],
  },
  'Cuerpo y desodorantes': {
    Desodorantes: ['Desodorante', 'Desodorante antitranspirante'],
    'Ducha y manos': ['Gel de ducha desodorante', 'Crema de manos'],
  },
  'Suplementos y vitaminas': {
    'Belleza (piel y cabello)': ['Belleza - Piel', 'Belleza - Cabello', 'Cuidado de la piel'],
    'Energía y vitalidad': ['Vitalidad'],
    'Defensas e inmunidad': ['Inmunidad', 'Inmunidad - Aminoácidos', 'Minerales - Inmunidad'],
    'Estrés, sueño y mente': ['Antiestrés', 'Sueño y equilibrio emocional', 'Salud cerebral'],
    'Articulaciones y circulación': ['Articulaciones', 'Circulación'],
    'Bienestar femenino': [
      'Bienestar femenino', 'Balance hormonal', 'Minerales - Bienestar femenino',
      'Minerales - Articulaciones - Bienestar femenino',
    ],
    'Digestión y detox': ['Digestión y nutrición', 'Suplementos digestivos', 'Detox', 'Detoxificación', 'Probiótico'],
    Antioxidantes: ['Protección celular'],
    'Otras presentaciones': [
      'Capsulas', 'Cápsulas', 'Comprimidos', 'Comprimidos efervescentes', 'Comprimidos masticables', 'Polvo',
      'sobres granulados',
    ],
  },
  'Botiquín y salud': {
    'Cicatrización': ['Crema cicatrizante', 'Gel cicatrizante'],
    'Ojos y oídos': ['Gotas oculares', 'Gotas Óticas'],
    'Nariz y garganta': ['Spray nasal', 'Spray oral', 'Jarabe'],
  },
};

export const OTHER_FAMILY = 'Otros productos';

export const FAMILY_ORDER = [...Object.keys(TREE), OTHER_FAMILY];

const LOOKUP = new Map<string, { familia: string; sub: string }>();
for (const [familia, subs] of Object.entries(TREE)) {
  for (const [sub, labels] of Object.entries(subs)) {
    for (const label of labels) LOOKUP.set(facetKey(label), { familia, sub });
  }
}

export function classify(p: { categoria?: string; familia?: string; subcategoria?: string }) {
  if (p.familia) return { familia: facetLabel(p.familia), sub: facetLabel(p.subcategoria || p.categoria || '') };
  const hit = LOOKUP.get(facetKey(p.categoria || ''));
  if (hit) return hit;
  return { familia: OTHER_FAMILY, sub: facetLabel(p.categoria || '') };
}

// URL-safe form of a family/subcategory name: "Cara y piel" -> "cara-y-piel".
export const slug = (s: string) => fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
