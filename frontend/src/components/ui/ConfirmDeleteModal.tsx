import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDeleteModal: React.FC<Props> = ({ 
  isOpen, 
  title, 
  message, 
  onConfirm, 
  onCancel 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md px-margin">
      <div className="bg-surface-container-high border border-white/10 rounded-xl p-md max-w-sm w-full shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center gap-sm mb-sm text-error">
          <AlertTriangle size={24} />
          <h3 className="text-title-sm font-title-sm text-on-background">{title}</h3>
        </div>
        <p className="text-body-md font-body-md text-on-surface-variant mb-lg">
          {message}
        </p>
        <div className="flex justify-end gap-sm">
          <button 
            onClick={onCancel}
            className="px-gutter py-xs rounded-lg border border-white/20 text-on-background hover:bg-white/5 transition-colors font-label-caps text-label-caps"
          >
            CANCELAR
          </button>
          <button 
            onClick={onConfirm}
            className="px-gutter py-xs rounded-lg bg-primary-container text-white hover:bg-primary-container/80 transition-colors font-label-caps text-label-caps"
          >
            ELIMINAR
          </button>
        </div>
      </div>
    </div>
  );
};
