export const HelpModal = ({ onClose }: { onClose: () => void }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content fade-in" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--text-bold)' }}>Ayuda y Preguntas Frecuentes</h2>
        
        <div className="faq-list">
          <div className="faq-item">
            <div className="faq-question">¿Cómo agrego un medicamento?</div>
            <div className="faq-answer">Usa el botón "+ Agregar Medicamento" en la pantalla principal. Solo necesitas el nombre y la hora.</div>
          </div>
          <div className="faq-item">
            <div className="faq-question">¿Cómo marco una toma?</div>
            <div className="faq-answer">Haz clic en el ícono de check del medicamento cuando sea la hora. Se registrará la hora actual.</div>
          </div>
          <div className="faq-item">
            <div className="faq-question">¿Puedo eliminar un medicamento?</div>
            <div className="faq-answer">Sí, haz clic en el ícono de papelera (rojo) que aparece junto al medicamento.</div>
          </div>
          <div className="faq-item">
            <div className="faq-question">¿Dónde veo las tomas de los días anteriores?</div>
            <div className="faq-answer">Actualmente la aplicación se centra en tu progreso diario. Se reiniciará a medianoche para el siguiente día.</div>
          </div>
        </div>
      </div>
    </div>
  );
};
