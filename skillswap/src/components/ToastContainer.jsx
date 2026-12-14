import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useSkillSwap } from '../context/SkillSwapContext';

const STYLES = {
  success: {
    border: 'border-[#54CBA5]/40',
    iconBg: 'bg-[#54CBA5]/15 text-[#1E9A74]',
    Icon: CheckCircle2,
  },
  error: {
    border: 'border-rose-300',
    iconBg: 'bg-rose-100 text-rose-600',
    Icon: AlertCircle,
  },
  info: {
    border: 'border-[#7C5CFC]/30',
    iconBg: 'bg-[#7C5CFC]/12 text-[#7C5CFC]',
    Icon: Info,
  },
};

export function ToastContainer() {
  const { toasts, dismissToast } = useSkillSwap();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6"
      role="region"
      aria-label="Notifications"
    >
      {toasts.map((toast) => {
        const style = STYLES[toast.type] || STYLES.info;
        const { Icon } = style;
        return (
          <div
            key={toast.id}
            className={`animate-modal-pop flex items-start gap-3 rounded-[20px] border ${style.border} bg-white/95 p-4 shadow-xl shadow-[#252B42]/10 backdrop-blur-md`}
          >
            <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${style.iconBg}`}>
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#252B42]">{toast.title}</p>
              {toast.message && (
                <p className="mt-0.5 text-xs leading-relaxed text-[#252B42]/70">
                  {toast.message}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-lg p-1 text-[#252B42]/40 transition hover:bg-slate-100 hover:text-[#252B42]"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
