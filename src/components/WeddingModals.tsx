import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, X } from 'lucide-react';
import { LeafDivider } from './BotanicalIllustrations';

export interface RsvpSubmission {
  fullName: string;
  phone: string;
  attending: 'yes' | 'no';
  guestCount: number;
  companionNames: string;
  dietaryNotes: string;
  message: string;
  submittedAt: string;
}

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({
  open,
  onClose,
  title,
  subtitle,
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E2415]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto linen-paper text-[#2D3421] rounded-3xl border border-[#C9C2AE] shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-full text-[#4A5438] hover:bg-[#4A5438]/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5438] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center pr-6">
          <h3 id="modal-title" className="font-script text-4xl text-[#3B442C] leading-tight">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-1.5 text-sm text-[#5E664F] font-editorial">
              {subtitle}
            </p>
          )}
        </div>

        <LeafDivider className="my-4" />

        {children}
      </div>
    </div>
  );
};

export const RsvpModal: React.FC<{
  open: boolean;
  onClose: () => void;
  existingRsvp: RsvpSubmission | null;
  onSave: (data: RsvpSubmission) => void;
}> = ({ open, onClose, existingRsvp, onSave }) => {
  const [fullName, setFullName] = useState(existingRsvp?.fullName ?? '');
  const [phone, setPhone] = useState(existingRsvp?.phone ?? '');
  const [attending, setAttending] = useState<'yes' | 'no'>(existingRsvp?.attending ?? 'yes');
  const [guestCount, setGuestCount] = useState(existingRsvp?.guestCount ?? 1);
  const [companionNames, setCompanionNames] = useState(existingRsvp?.companionNames ?? '');
  const [dietaryNotes, setDietaryNotes] = useState(existingRsvp?.dietaryNotes ?? 'Nenhuma restrição');
  const [message, setMessage] = useState(existingRsvp?.message ?? '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open && existingRsvp) {
      setFullName(existingRsvp.fullName);
      setPhone(existingRsvp.phone);
      setAttending(existingRsvp.attending);
      setGuestCount(existingRsvp.guestCount);
      setCompanionNames(existingRsvp.companionNames);
      setDietaryNotes(existingRsvp.dietaryNotes);
      setMessage(existingRsvp.message);
    }
  }, [open, existingRsvp]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Por favor, informe seu nome completo.');
      return;
    }
    if (!phone.trim()) {
      setError('Por favor, informe um telefone ou WhatsApp para contato.');
      return;
    }
    setError('');
    onSave({
      fullName: fullName.trim(),
      phone: phone.trim(),
      attending,
      guestCount: attending === 'yes' ? guestCount : 0,
      companionNames: attending === 'yes' ? companionNames.trim() : '',
      dietaryNotes: attending === 'yes' ? dietaryNotes : '',
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    });
    onClose();
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Confirmação de Presença"
      subtitle="Por favor, responda até 1º de setembro de 2026"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-left font-editorial">
        {error && (
          <div className="p-3 rounded-xl bg-[#7F2F2F]/10 border border-[#7F2F2F]/30 text-[#682323] text-sm">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="rsvp-name" className="block text-sm font-semibold text-[#3B442C] mb-1">
            Nome completo
          </label>
          <input
            id="rsvp-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Ex.: Beatriz Almeida"
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#CFC8B6] text-[#2D3421] placeholder:text-[#8B917D] focus:outline-none focus:ring-2 focus:ring-[#4A5438]"
          />
        </div>

        <div>
          <label htmlFor="rsvp-phone" className="block text-sm font-semibold text-[#3B442C] mb-1">
            WhatsApp ou telefone
          </label>
          <input
            id="rsvp-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(54) 99999-9999"
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#CFC8B6] text-[#2D3421] placeholder:text-[#8B917D] focus:outline-none focus:ring-2 focus:ring-[#4A5438]"
          />
        </div>

        <div>
          <span className="block text-sm font-semibold text-[#3B442C] mb-1.5">
            Você poderá celebrar conosco?
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setAttending('yes')}
              className={`py-2.5 px-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                attending === 'yes'
                  ? 'bg-[#4A5438] text-[#FAF8F3] border-[#4A5438]'
                  : 'bg-[#FAF8F3] text-[#3B442C] border-[#CFC8B6] hover:bg-[#E7E2D4]'
              }`}
            >
              Sim, estarei lá
            </button>
            <button
              type="button"
              onClick={() => setAttending('no')}
              className={`py-2.5 px-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                attending === 'no'
                  ? 'bg-[#4A5438] text-[#FAF8F3] border-[#4A5438]'
                  : 'bg-[#FAF8F3] text-[#3B442C] border-[#CFC8B6] hover:bg-[#E7E2D4]'
              }`}
            >
              Não poderei ir
            </button>
          </div>
        </div>

        {attending === 'yes' && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="rsvp-count" className="block text-sm font-semibold text-[#3B442C] mb-1">
                  Total de pessoas (incluindo você)
                </label>
                <select
                  id="rsvp-count"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#CFC8B6] text-[#2D3421] focus:outline-none focus:ring-2 focus:ring-[#4A5438] tabular-nums"
                >
                  <option value={1}>1 pessoa</option>
                  <option value={2}>2 pessoas</option>
                  <option value={3}>3 pessoas</option>
                  <option value={4}>4 pessoas</option>
                </select>
              </div>

              <div>
                <label htmlFor="rsvp-diet" className="block text-sm font-semibold text-[#3B442C] mb-1">
                  Restrição alimentar
                </label>
                <select
                  id="rsvp-diet"
                  value={dietaryNotes}
                  onChange={(e) => setDietaryNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#CFC8B6] text-[#2D3421] focus:outline-none focus:ring-2 focus:ring-[#4A5438]"
                >
                  <option value="Nenhuma restrição">Nenhuma restrição</option>
                  <option value="Vegetariano">Vegetariano</option>
                  <option value="Vegano">Vegano</option>
                  <option value="Sem glúten / lactose">Sem glúten / lactose</option>
                </select>
              </div>
            </div>

            {guestCount > 1 && (
              <div>
                <label htmlFor="rsvp-companions" className="block text-sm font-semibold text-[#3B442C] mb-1">
                  Nome(s) do(s) acompanhante(s)
                </label>
                <input
                  id="rsvp-companions"
                  type="text"
                  value={companionNames}
                  onChange={(e) => setCompanionNames(e.target.value)}
                  placeholder="Ex.: Rafael Souza"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#CFC8B6] text-[#2D3421] placeholder:text-[#8B917D] focus:outline-none focus:ring-2 focus:ring-[#4A5438]"
                />
              </div>
            )}
          </>
        )}

        <div>
          <label htmlFor="rsvp-msg" className="block text-sm font-semibold text-[#3B442C] mb-1">
            Recado aos noivos ou sugestão de música (opcional)
          </label>
          <textarea
            id="rsvp-msg"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Deixe um carinho para Ryan & Fran..."
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F3] border border-[#CFC8B6] text-[#2D3421] placeholder:text-[#8B917D] focus:outline-none focus:ring-2 focus:ring-[#4A5438]"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full border border-[#B9B29E] text-sm font-medium text-[#4A5438] hover:bg-[#E7E2D4] transition-colors cursor-pointer whitespace-nowrap"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-7 py-2.5 rounded-full bg-[#4A5438] text-[#FAF8F3] text-sm font-medium tracking-wide hover:bg-[#3B442C] transition-colors cursor-pointer whitespace-nowrap"
          >
            Salvar Confirmação
          </button>
        </div>
      </form>
    </ModalShell>
  );
};

export const MapModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);
  const fullAddress = 'Estrada das Hortênsias, 480 — Passo Fundo - RS';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Local da Cerimônia"
      subtitle="Palacete Jardim das Acácias"
    >
      <div className="space-y-4 text-center font-editorial">
        <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#D4CEBD]">
          <div className="flex items-center justify-center gap-2 text-[#4A5438] font-semibold">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>Endereço Completo</span>
          </div>
          <p className="mt-1.5 text-base text-[#2D3421]">{fullAddress}</p>
          <p className="mt-1 text-xs text-[#5E664F] tabular-nums">
            Coordenadas: 28°15&apos;46&quot;S · 52°24&apos;24&quot;W · Estacionamento com valet no local
          </p>
        </div>

        <div className="text-sm text-[#4E5640] leading-relaxed">
          <p>
            A cerimônia acontecerá nos jardins externos a partir das <strong className="tabular-nums">16:30</strong>.
            Recomendamos chegar a partir das <strong className="tabular-nums">15:30</strong> para desfrutar das boas-vindas.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#4A5438]/40 text-sm font-medium text-[#3B442C] hover:bg-[#4A5438]/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Endereço copiado' : 'Copiar endereço'}
          </button>

          <a
            href="https://maps.google.com/?q=Passo+Fundo+RS"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#4A5438] text-[#FAF8F3] text-sm font-medium hover:bg-[#3B442C] transition-colors whitespace-nowrap"
          >
            <span>Abrir no Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </ModalShell>
  );
};
