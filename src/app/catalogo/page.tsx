import { Suspense } from 'react';
import CatalogView from '@/components/catalog/CatalogView';

// useSearchParams in CatalogView needs a Suspense boundary to prerender.
export default function CatalogoPage() {
  return (
    <Suspense>
      <CatalogView />
    </Suspense>
  );
}
