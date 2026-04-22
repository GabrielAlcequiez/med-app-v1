import { useState, useMemo } from 'react';
import type { FormEvent } from 'react';

interface MedicationFormProps {
  onAdd: (nombre: string, hora: string) => void;
  onCancel: () => void;
}

export const MedicationForm = ({ onAdd, onCancel }: MedicationFormProps) => {
  const [nombre, setNombre] = useState('');
  const [hora, setHora] = useState('');
  const [errors, setErrors] = useState<{ nombre?: string; hora?: string }>({});

  const isFormValid = useMemo(() => {
    return nombre.trim() !== '' && hora !== '';
  }, [nombre, hora]);

  const validate = () => {
    const newErrors: { nombre?: string; hora?: string } = {};
    if (!nombre.trim()) newErrors.nombre = 'El nombre no puede estar vacío.';
    if (!hora) newErrors.hora = 'Debe seleccionar una hora.';
    return newErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    onAdd(nombre.trim(), hora);
    setNombre('');
    setHora('');
    setErrors({});
  };

  return (
    <form className="card form-container fade-in" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="nombre">Nombre del Medicamento / Suplemento</label>
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej. Paracetamol 500mg"
            autoFocus
            required
          />
          {errors.nombre && <span className="error-message">{errors.nombre}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="hora">Hora Estimada</label>
          <input
            type="time"
            id="hora"
            value={hora}
            onChange={(e) => setHora(e.target.value)}
            required
          />
          {errors.hora && <span className="error-message">{errors.hora}</span>}
        </div>
      </div>
      
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <button 
          type="submit" 
          className="btn-primary" 
          style={{ flex: 1 }}
          disabled={!isFormValid}
        >
          Guardar Medicamento
        </button>
        <button 
          type="button" 
          onClick={onCancel}
          style={{ 
            background: 'var(--bg-color)', 
            color: 'var(--text-main)', 
            border: '1px solid var(--card-border)'
          }}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};
