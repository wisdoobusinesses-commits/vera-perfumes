import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Fragrance, Settings } from '@/lib/types';
import { withCatalog } from './catalog';
import { WHATSAPP } from './contact';

const DEFAULT_SETTINGS: Settings = { whatsapp_number: WHATSAPP, price_50: 0, price_100: 0 };

export function useFragrances() {
  const [fragrances, setFragrances] = useState<Fragrance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    supabase
      .from('fragrances')
      .select('*')
      .order('sort_order')
      .then(({ data, error: err }) => {
        if (err) { setError(null); setFragrances(withCatalog([])); }
        else {
          setFragrances(withCatalog((data as Fragrance[]) ?? []));
          setError(null);
        }
        setLoading(false);
      });
  };

  useEffect(load, []);

  return { fragrances, loading, error, reload: load };
}

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('settings').select('*').limit(1).maybeSingle().then(({ data }) => {
      if (data) setSettings({ ...(data as Settings), whatsapp_number: WHATSAPP });
      setLoading(false);
    });
  }, []);

  return { settings, loading };
}

export function buildWhatsAppUrl(number: string, message: string): string | null {
  const digits = number.replace(/[^\d]/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
