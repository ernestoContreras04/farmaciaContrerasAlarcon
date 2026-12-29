// Vuelca la colección `productos` de Firestore a public/data/products.json.
// Ejecutar cuando cambien los productos: node scripts/exportar-catalogo.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const json = readFileSync(path.join(process.cwd(), 'serviceAccount.json'), 'utf8');
if (!getApps().length) initializeApp({ credential: cert(JSON.parse(json)) });

const snap = await getFirestore('farmacia').collection('productos').get();
const productos = snap.docs
  .map(d => {
    const p = d.data();
    return {
      nombre: p.Nombre ?? '',
      descripcion: p.Descripcion ?? '',
      precio: Number(p.Precio ?? 0),
      // `Tipo` es la etiqueta fina que alimenta las categorías ("Contorno de ojos");
      // `Categoria` es el grupo amplio ("Cuidado facial") y solo se usa como respeldo.
      categoria: p.Tipo ?? p.Categoria ?? '',
      marca: p.Marca ?? '',
      imagen: p.ruta_imagen ?? '',
    };
  })
  .filter(p => p.nombre);

const out = {
  metadata: {
    fecha_generacion: new Date().toISOString(),
    total_productos: productos.length,
    fuente: 'Firestore (colección productos)',
    version: '1.0',
  },
  productos,
};

const target = path.join(process.cwd(), 'public/data/products.json');
mkdirSync(path.dirname(target), { recursive: true });
writeFileSync(target, JSON.stringify(out, null, 2));
console.log(`Escritos ${productos.length} productos en ${target}`);