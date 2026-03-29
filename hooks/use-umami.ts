import { useCallback } from 'react';

type EventData = {
  [key: string]: string | number | boolean;
};

export function useUmami() {
  const track = useCallback((eventName: string, eventData?: EventData) => {
    // Só trackeia em produção e se Umami estiver carregado
    if (typeof window !== 'undefined' && window.umami) {
      window.umami.track(eventName, eventData);
    }
  }, []);

  return { track };
}

// Declaração TypeScript global para window.umami
declare global {
  interface Window {
    umami?: {
      track: (eventName: string, eventData?: EventData) => void;
    };
  }
}
