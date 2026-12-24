import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export default function VisitorCounter() {
  const [visitas, setVisitas] = useState(null);

  useEffect(() => {
    async function registrarVisita() {
      const jaContou = sessionStorage.getItem('af_visita_contada');

      if (!jaContou) {
        const { data, error } = await supabase.rpc('incrementar_visita');
        if (!error) {
          setVisitas(data);
          sessionStorage.setItem('af_visita_contada', 'true');
        }
      } else {
        const { data, error } = await supabase
          .from('site_stats')
          .select('total')
          .eq('id', 'visitas')
          .single();
        if (!error && data) setVisitas(data.total);
      }
    }

    registrarVisita();
  }, []);

  if (visitas === null) return null;

  return (
    <div className="visitor-badge">
      <span className="visitor-dot" />
      <span>
        <strong>{visitas.toLocaleString('pt-BR')}</strong> visitas
      </span>
    </div>
  );
}