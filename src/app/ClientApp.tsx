'use client';

import dynamic from 'next/dynamic';

// The experience relies on browser-only APIs (audio, microphone, matchMedia),
// so it renders on the client only, with no server/client hydration mismatches.
const App = dynamic(() => import('../App'), { ssr: false });

export default function ClientApp() {
  return <App />;
}
