import React, { useEffect, useState } from 'react';
import { Calendar, Clock, ExternalLink, MapPin, X } from 'lucide-react';
import { GoldHeartDivider } from './BotanicalIllustrations';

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2E341F]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto linen-paper text-[#3C422B] rounded-3xl border border-[#C1A266] shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-full text-[#434B2D] hover:bg-[#434B2D]/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#434B2D] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center pr-6">
          <h3 id="modal-title" className="font-script text-4xl text-[#434B2D] leading-tight">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-1.5 text-sm text-[#656C50] font-editorial">
              {subtitle}
            </p>
          )}
        </div>

        <GoldHeartDivider className="my-4" />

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
      subtitle="Por favor, responda até 10 de janeiro de 2027"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-left font-editorial">
        {error && (
          <div className="p-3 rounded-xl bg-[#7F2F2F]/10 border border-[#7F2F2F]/30 text-[#682323] text-sm">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="rsvp-name" className="block text-sm font-semibold text-[#3C422B] mb-1">
            Nome completo
          </label>
          <input
            id="rsvp-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Ex.: Beatriz Almeida"
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#D4C5A3] text-[#3C422B] placeholder:text-[#8E937C] focus:outline-none focus:ring-2 focus:ring-[#B99756]"
          />
        </div>

        <div>
          <label htmlFor="rsvp-phone" className="block text-sm font-semibold text-[#3C422B] mb-1">
            WhatsApp ou telefone
          </label>
          <input
            id="rsvp-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(54) 99999-9999"
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#D4C5A3] text-[#3C422B] placeholder:text-[#8E937C] focus:outline-none focus:ring-2 focus:ring-[#B99756]"
          />
        </div>

        <div>
          <span className="block text-sm font-semibold text-[#3C422B] mb-1.5">
            Você poderá celebrar conosco?
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setAttending('yes')}
              className={`py-2.5 px-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                attending === 'yes'
                  ? 'bg-[#434B2D] text-[#FAF7F0] border-[#434B2D]'
                  : 'bg-[#FAF7F0] text-[#3C422B] border-[#D4C5A3] hover:bg-[#ECE4D2]'
              }`}
            >
              Sim, estarei lá
            </button>
            <button
              type="button"
              onClick={() => setAttending('no')}
              className={`py-2.5 px-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                attending === 'no'
                  ? 'bg-[#434B2D] text-[#FAF7F0] border-[#434B2D]'
                  : 'bg-[#FAF7F0] text-[#3C422B] border-[#D4C5A3] hover:bg-[#ECE4D2]'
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
                <label htmlFor="rsvp-count" className="block text-sm font-semibold text-[#3C422B] mb-1">
                  Total de pessoas (incluindo você)
                </label>
                <select
                  id="rsvp-count"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#D4C5A3] text-[#3C422B] focus:outline-none focus:ring-2 focus:ring-[#B99756] tabular-nums"
                >
                  <option value={1}>1 pessoa</option>
                  <option value={2}>2 pessoas</option>
                  <option value={3}>3 pessoas</option>
                  <option value={4}>4 pessoas</option>
                </select>
              </div>

              <div>
                <label htmlFor="rsvp-diet" className="block text-sm font-semibold text-[#3C422B] mb-1">
                  Restrição alimentar
                </label>
                <select
                  id="rsvp-diet"
                  value={dietaryNotes}
                  onChange={(e) => setDietaryNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#D4C5A3] text-[#3C422B] focus:outline-none focus:ring-2 focus:ring-[#B99756]"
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
                <label htmlFor="rsvp-companions" className="block text-sm font-semibold text-[#3C422B] mb-1">
                  Nome(s) do(s) acompanhante(s)
                </label>
                <input
                  id="rsvp-companions"
                  type="text"
                  value={companionNames}
                  onChange={(e) => setCompanionNames(e.target.value)}
                  placeholder="Ex.: Rafael Souza"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#D4C5A3] text-[#3C422B] placeholder:text-[#8E937C] focus:outline-none focus:ring-2 focus:ring-[#B99756]"
                />
              </div>
            )}
          </>
        )}

        <div>
          <label htmlFor="rsvp-msg" className="block text-sm font-semibold text-[#3C422B] mb-1">
            Recado aos noivos (opcional)
          </label>
          <textarea
            id="rsvp-msg"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Deixe uma mensagem especial para Francieli & Ryan..."
            className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#D4C5A3] text-[#3C422B] placeholder:text-[#8E937C] focus:outline-none focus:ring-2 focus:ring-[#B99756]"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full border border-[#C1A266] text-sm font-medium text-[#434B2D] hover:bg-[#ECE4D2] transition-colors cursor-pointer whitespace-nowrap"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-7 py-2.5 rounded-full bg-[#434B2D] text-[#FAF7F0] text-sm font-medium tracking-wide hover:bg-[#353C23] transition-colors cursor-pointer whitespace-nowrap"
          >
            Salvar Confirmação
          </button>
        </div>
      </form>
    </ModalShell>
  );
};

export const MapModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const venueAddress = 'R. Armando de Felipo, 264 - José Alexandre Zachia, Passo Fundo - RS, 99042-170';
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueAddress)}`;

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Local da Cerimônia"
      subtitle="Igreja Gideões da Fé"
    >
      <div className="space-y-4 text-center font-editorial">
        {/* Highlighted Ceremony Date, Time & Arrival Card */}
        <div className="p-5 rounded-2xl bg-gradient-to-b from-[#FAF7F0] to-[#F4ECDC] border border-[#C1A266]/80 shadow-xs">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#A8884B] font-semibold">
            Informações da Cerimônia
          </p>

          <div className="mt-3.5 grid grid-cols-2 divide-x divide-[#C1A266]/35">
            <div className="px-2 flex flex-col items-center">
              <Calendar className="w-4 h-4 text-[#A8884B] mb-1" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#656C50]">Sábado</span>
              <span className="mt-0.5 text-base sm:text-lg font-semibold text-[#434B2D] tabular-nums">
                06 | 02 | 2027
              </span>
            </div>

            <div className="px-2 flex flex-col items-center">
              <Clock className="w-4 h-4 text-[#A8884B] mb-1" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#656C50]">Horário</span>
              <span className="mt-0.5 text-base sm:text-lg font-semibold text-[#434B2D] tabular-nums">
                18:30h
              </span>
            </div>
          </div>

          <p className="mt-4 pt-3.5 border-t border-[#C1A266]/30 text-sm text-[#434B2D] leading-relaxed max-w-sm mx-auto">
            A cerimônia terá início pontualmente às <strong className="tabular-nums">18:30h</strong>.
            Recomendamos chegar a partir das <strong className="tabular-nums">18:00h</strong> para
            recepção e acomodação com tranquilidade.
          </p>
        </div>

        {/* Balanced Address Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF7F0] border border-[#D4C5A3]">
          <div className="flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-[#A8884B] font-semibold">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>Localização</span>
          </div>
          <p className="mt-2 text-base sm:text-lg font-semibold text-[#3C422B] leading-snug">
            R. Armando de Felipo, 264
          </p>
          <p className="mt-0.5 text-sm text-[#5E664F] leading-snug">
            José Alexandre Zachia · Passo Fundo - RS, 99042-170
          </p>
        </div>

        <div className="pt-2 flex justify-center">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-[#434B2D] text-[#FAF7F0] border border-[#C1A266]/60 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] hover:bg-[#353C23] transition-colors shadow-sm whitespace-nowrap"
          >
            <span>Abrir no Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </ModalShell>
  );
};
