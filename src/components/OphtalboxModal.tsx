import { useEffect } from 'react';
import { useLocale } from '../i18n/LocaleContext';

interface OphtalboxModalProps {
  open: boolean;
  onClose: () => void;
}

export function OphtalboxModal({ open, onClose }: OphtalboxModalProps) {
  const { t } = useLocale();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ophtalbox-modal-title"
      onClick={onClose}
    >
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <p className="eyebrow" style={{ marginBottom: '0.6rem' }}>
              <span className="eyebrow-rule" />
              {t('Ophtalmologistes · Meuble connecté', 'Ophthalmologists · Connected Cabinet')}
            </p>
            <h2 id="ophtalbox-modal-title" className="display-md">
              Ophtalbox
            </h2>
          </div>

          <button type="button" className="modal-close" onClick={onClose}>
            {t('Fermer', 'Close')}
          </button>
        </div>

        <div className="modal-video-wrap">
          <iframe
            src="https://www.youtube-nocookie.com/embed/-9ep-YdoIJk?rel=0"
            title={t(
              'Présentation Ophtalbox — Meuble connecté de lentilles d’essai',
              'Ophtalbox Presentation — Connected Trial Contact Lens Cabinet'
            )}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
