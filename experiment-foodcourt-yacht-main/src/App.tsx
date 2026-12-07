import { lazy, Suspense } from 'react';

const YachtApp = lazy(() => import('./yacht/YachtApp'));

export default function App() {
  return <Suspense fallback={<div className="y-loading">Caricamento dello yacht…</div>}><YachtApp /></Suspense>;
}
