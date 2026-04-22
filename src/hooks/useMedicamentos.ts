import { useState, useEffect } from 'react';
import type { Medicamento } from '../types';

const getFechaHoy = () => new Date().toISOString().split('T')[0];
const getHoraActual = () => new Date().toTimeString().slice(0, 5);

export const useMedicamentos = () => {
  const [medicamentos, setMedicamentos] = useState<Medicamento[]>(() => {
    const saved = localStorage.getItem('medicamentos');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map((med: any) => ({
          ...med,
          registros: med.registros || med.historial ? { ...med.historial } : {}
        }));
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const getRegistrosHoy = (med: Medicamento): string[] => {
    const hoy = getFechaHoy();
    return med.registros?.[hoy] || [];
  };

  useEffect(() => {
    localStorage.setItem('medicamentos', JSON.stringify(medicamentos));
  }, [medicamentos]);

  const agregarMedicamento = (nombre: string, hora: string) => {
    const nuevo: Medicamento = {
      id: crypto.randomUUID(),
      nombre,
      hora,
      registros: {}
    };
    setMedicamentos(prev => {
      const nuevos = [...prev, nuevo];
      return nuevos.sort((a, b) => a.hora.localeCompare(b.hora));
    });
  };

  const eliminarMedicamento = (id: string) => {
    setMedicamentos(prev => prev.filter(m => m.id !== id));
  };

  const registrarToma = (id: string, hora?: string) => {
    const hoy = getFechaHoy();
    const horaRegistro = hora || getHoraActual();
    
    setMedicamentos(prev => prev.map(med => {
      if (med.id === id) {
        const registrosHoy = med.registros?.[hoy] || [];
        const yaRegistrado = registrosHoy.includes(horaRegistro);
        
        const nuevosRegistros = {
          ...med.registros,
          [hoy]: yaRegistrado
            ? registrosHoy.filter(h => h !== horaRegistro)
            : [...registrosHoy, horaRegistro].sort()
        };
        
        return { ...med, registros: nuevosRegistros };
      }
      return med;
    }));
  };

  return {
    medicamentos,
    agregarMedicamento,
    eliminarMedicamento,
    registrarToma,
    getRegistrosHoy
  };
};
