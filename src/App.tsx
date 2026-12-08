/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import {
  BotanicalGarland,
  CeremonyRingsIllustration,
  BaroqueMonogramCrest,
  LeafDivider,
  ManorArchitecturalIllustration,
  ReceptionIllustration,
  SparklersIllustration,
  WeddingCakeIllustration,
} from './components/BotanicalIllustrations';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import {
  MapModal,
  RsvpModal,
  RsvpSubmission,
} from './components/WeddingModals';

const HERO_ROSES_IMAGE = '/src/assets/images/hero_roses_clean_1796694565909.jpg';
const FOOTER_ROSES_IMAGE = '/src/assets/images/footer_roses_painting_1796694536970.jpg';
const OVAL_PORTRAIT_IMAGE = '/src/assets/images/bridal_dress_oval_1796692347618.jpg';
const RSVP_STORAGE_KEY = 'ryan_fran_rsvp_v1';

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TIMELINE_EVENTS = [
  {
    time: '15:30',
    title: 'Recepção dos Convidados',
    description: 'Boas-vindas no jardim com música ao vivo e drinques artesanais',
    Illustration: ReceptionIllustration,
  },
  {
    time: '16:30',
    title: 'Cerimônia ao Ar Livre',
    description: 'Nosso momento mais emocionante sob as árvores do palacete',
    Illustration: CeremonyRingsIllustration,
  },
  {
    time: '18:00',
    title: 'Jantar & Celebração',
    description: 'Gastronomia, brindes especiais e pista de dança aberta',
    Illustration: WeddingCakeIllustration,
  },
  {
    time: '00:00',
    title: 'Encerramento da Noite',
    description: 'Despedida dos noivos com chuva de luzes e gratidão eterna',
    Illustration: SparklersIllustration,
  },
];

export default function App() {
  const [heroImgError, setHeroImgError] = useState(false);
  const [ovalImgError, setOvalImgError] = useState(false);
  const [introOpen, setIntroOpen] = useState(true);
  const [heroVisible, setHeroVisible] = useState(false);

  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);

  const handleFadeStart = useCallback(() => {
    setHeroVisible(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroOpen(false);
    setHeroVisible(true);
  }, []);

  const [savedRsvp, setSavedRsvp] = useState<RsvpSubmission | null>(() => {
    try {
      const raw = localStorage.getItem(RSVP_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as RsvpSubmission) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!savedRsvp) return;
    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(savedRsvp));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedRsvp]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#4A5438] text-[#F2EFE6] font-editorial selection:bg-[#6A7652] selection:text-[#FAF8F3]">
        <main>
          {/* SECTION 1: Hero Atmospheric Painterly Roses Backdrop + Ornate Baroque Monogram Crest */}
          <section
            id="inicio"
            className="relative overflow-hidden bg-gradient-to-b from-[#252C1A] via-[#343E25] to-[#4A5438] pt-16 pb-16 sm:pt-20 sm:pb-20 px-4"
          >
            {!heroImgError && (
              <motion.img
                src={HERO_ROSES_IMAGE}
                alt="Pintura a óleo clássica de rosas brancas e folhagem verde-oliva"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                initial={{ scale: 1.06 }}
                animate={heroVisible ? { scale: 1 } : { scale: 1.06 }}
                transition={{ duration: 2.4, ease: SMOOTH_EASE }}
                className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
              />
            )}
            {/* Measured scrim to preserve editorial contrast over white impasto roses */}
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#1D2314]/65 via-[#242C19]/58 to-[#2D3520]/78"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0.25, y: 18, scale: 0.96 }}
              animate={
                heroVisible
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0.25, y: 18, scale: 0.96 }
              }
              transition={{ duration: 1.7, ease: SMOOTH_EASE }}
              className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center"
            >
              <BaroqueMonogramCrest
                coupleNames="Ryan & Fran"
                dateLabel="10 / OUTUBRO / 2026"
                animateIn={heroVisible}
                onCrestClick={() => scrollToSection('boas-vindas')}
              />

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 1.1, delay: 0.35, ease: SMOOTH_EASE }}
                className="mt-6 flex items-center justify-center text-xs uppercase tracking-[0.22em] text-[#E6E1D3]"
              >
                <span className="tabular-nums">Passo Fundo · 16h30</span>
              </motion.div>
            </motion.div>
          </section>

          {/* SECTION 2: Cream Arch Welcome & Save the Date Flowing Into Deep Olive */}
          <section id="boas-vindas" className="relative bg-[#4A5438]">
            {/* Cream Paper Container with Iconic Bottom Semicircular U-Arch */}
            <div className="linen-paper text-[#2D3421] rounded-b-[140px] sm:rounded-b-[260px] md:rounded-b-[340px] shadow-[0_24px_60px_rgba(22,27,15,0.28)] pt-10 sm:pt-14 pb-16 sm:pb-24 px-5 sm:px-10">
              <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
                {/* Top Symmetrical Botanical Garland & Oval Bridal Portrait */}
                <div className="relative w-full flex flex-col items-center">
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9, ease: SMOOTH_EASE }}
                    className="w-full -mb-14 sm:-mb-20 relative z-10 pointer-events-none"
                  >
                    <BotanicalGarland variant="top" />
                  </motion.div>

                  {/* Oval Portrait Frame */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.93 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.0, delay: 0.12, ease: SMOOTH_EASE }}
                    className="group relative z-0 w-44 h-60 sm:w-52 sm:h-72 rounded-[50%] p-1.5 border border-[#4A5438]/45 bg-[#FAF8F3] shadow-md overflow-hidden"
                  >
                    {!ovalImgError ? (
                      <img
                        src={OVAL_PORTRAIT_IMAGE}
                        alt="Detalhe clássico em preto e branco do vestido de noiva e terno caminhando juntos"
                        referrerPolicy="no-referrer"
                        onError={() => setOvalImgError(true)}
                        className="w-full h-full object-cover rounded-[50%] grayscale contrast-105 transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full rounded-[50%] bg-gradient-to-b from-[#DFD9C8] to-[#C8C1AD] flex items-center justify-center p-4 text-center">
                        <span className="font-script text-3xl text-[#4A5438]">R &amp; F</span>
                      </div>
                    )}
                  </motion.div>
                </div>

                {/* Welcome Letter */}
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, ease: SMOOTH_EASE }}
                  className="flex flex-col items-center"
                >
                  <h1 className="mt-10 font-script text-[2.45rem] sm:text-5xl text-[#3B442C] leading-tight text-balance">
                    Queridos familiares e amigos!
                  </h1>
                  <p className="mt-4 max-w-md text-base sm:text-lg leading-relaxed text-[#4E5640]">
                    Este é o convite oficial para o nosso casamento! Se você o recebeu, é porque faz parte
                    da nossa história e queremos muito celebrar este dia tão especial ao seu lado.
                  </p>

                  <motion.div
                    initial={{ opacity: 0, scaleX: 0.7 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: SMOOTH_EASE }}
                    className="my-8"
                  >
                    <LeafDivider />
                  </motion.div>

                  {/* Save the Date */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.85, delay: 0.15, ease: SMOOTH_EASE }}
                    className="flex flex-col items-center"
                  >
                    <h2 className="font-script text-[2.35rem] sm:text-5xl text-[#3B442C] leading-tight">
                      Save the Date
                    </h2>
                    <p className="mt-2 text-sm sm:text-base italic text-[#5E664F]">
                      Aqui começa a nossa eternidade
                    </p>
                    <p className="mt-2 text-sm sm:text-base font-semibold tracking-[0.26em] uppercase text-[#3B442C] tabular-nums">
                      10 / OUTUBRO / 2026
                    </p>
                  </motion.div>
                </motion.div>

                {/* Bottom Symmetrical Botanical Garland hugging the U-Arch */}
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, ease: SMOOTH_EASE }}
                  className="w-full mt-8 sm:mt-10 pointer-events-none"
                >
                  <BotanicalGarland variant="bottom" />
                </motion.div>
              </div>
            </div>
          </section>

          {/* SECTION 3: Venue ("Local da Cerimônia") on Deep Olive Green */}
          <section id="local" className="bg-[#4A5438] text-[#F2EFE6] py-16 sm:py-24 px-5 sm:px-8">
            <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease: SMOOTH_EASE }}
                className="flex flex-col items-center"
              >
                <h2 className="font-script text-[2.6rem] sm:text-5xl text-[#FAF8F3] leading-tight">
                  Local da Cerimônia
                </h2>

                <div className="mt-4 space-y-1 text-sm sm:text-base text-[#E6E1D3]">
                  <p className="tracking-[0.24em] uppercase tabular-nums text-xs sm:text-sm text-[#D6D0BE]">
                    10 / OUTUBRO / 2026
                  </p>
                  <p className="pt-2 font-semibold tracking-[0.16em] uppercase text-sm sm:text-base text-[#FAF8F3]">
                    &ldquo;Palacete Jardim das Acácias&rdquo;
                  </p>
                  <p className="text-sm sm:text-base text-[#DCD6C4]">
                    Estrada das Hortênsias, 480 · Passo Fundo - RS
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 22, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.0, delay: 0.1, ease: SMOOTH_EASE }}
                className="mt-8 sm:mt-10 w-full"
              >
                <ManorArchitecturalIllustration />
              </motion.div>

              <motion.button
                type="button"
                onClick={() => setMapOpen(true)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.65, ease: SMOOTH_EASE }}
                className="mt-8 px-8 py-3 rounded-full bg-[#F2EFE6] text-[#3B442C] text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] hover:bg-[#FAF8F3] transition-colors shadow-md cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F3]"
              >
                Ver no Mapa
              </motion.button>
            </div>
          </section>

          {/* SECTION 4: Timeline ("Programação") Inside Tall Cream Stadium Arch */}
          <section id="programacao" className="bg-[#4A5438] py-8 sm:py-12 px-4 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.95, ease: SMOOTH_EASE }}
              className="max-w-2xl lg:max-w-[740px] mx-auto linen-paper text-[#2D3421] rounded-[150px] sm:rounded-[260px] shadow-[0_24px_60px_rgba(20,25,14,0.3)] pt-10 sm:pt-14 pb-12 sm:pb-16 px-6 sm:px-14 flex flex-col items-center text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: SMOOTH_EASE }}
                className="w-full pointer-events-none"
              >
                <BotanicalGarland variant="top" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: SMOOTH_EASE }}
                className="mt-4 font-script text-[2.6rem] sm:text-5xl text-[#3B442C] leading-tight"
              >
                Programação
              </motion.h2>

              <div className="mt-10 w-full max-w-md space-y-8">
                {TIMELINE_EVENTS.map((item, idx) => {
                  const Illustration = item.Illustration;
                  return (
                    <motion.div
                      key={item.time}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.75,
                        delay: idx * 0.08,
                        ease: SMOOTH_EASE,
                      }}
                      className="flex flex-col items-center"
                    >
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: 0.65,
                          delay: idx * 0.08 + 0.08,
                          ease: SMOOTH_EASE,
                        }}
                      >
                        <Illustration />
                      </motion.div>
                      <p className="mt-3 text-xl sm:text-2xl font-medium tracking-[0.12em] text-[#3B442C] tabular-nums">
                        {item.time}
                      </p>
                      <h3 className="mt-1 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#4A5438]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-[#5E664F] leading-relaxed max-w-xs">
                        {item.description}
                      </p>
                      {idx < TIMELINE_EVENTS.length - 1 && (
                        <motion.div
                          initial={{ opacity: 0, scaleX: 0.75 }}
                          whileInView={{ opacity: 1, scaleX: 1 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 0.7, delay: 0.1, ease: SMOOTH_EASE }}
                          className="mt-7"
                        >
                          <LeafDivider />
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: SMOOTH_EASE }}
                className="w-full mt-10 pointer-events-none"
              >
                <BotanicalGarland variant="bottom" />
              </motion.div>
            </motion.div>
          </section>

          {/* SECTION 5: Second Cream Arch ("Confirmação de Presença") */}
          <section id="detalhes" className="bg-[#4A5438] pt-8 sm:pt-12 pb-16 sm:pb-24 px-4 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.95, ease: SMOOTH_EASE }}
              className="max-w-2xl lg:max-w-[740px] mx-auto linen-paper text-[#2D3421] rounded-[130px] sm:rounded-[200px] shadow-[0_24px_60px_rgba(20,25,14,0.3)] pt-10 sm:pt-14 pb-12 sm:pb-16 px-6 sm:px-14 flex flex-col items-center text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: SMOOTH_EASE }}
                className="w-full pointer-events-none"
              >
                <BotanicalGarland variant="top" />
              </motion.div>

              {/* Confirmação de Presença (RSVP) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, delay: 0.1, ease: SMOOTH_EASE }}
                className="mt-6 max-w-md flex flex-col items-center"
              >
                <h2 className="font-script text-[2.4rem] sm:text-5xl text-[#3B442C] leading-tight">
                  Confirmação de Presença
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4E5640]">
                  Por favor, confirme sua presença até 1º de setembro para que possamos preparar cada
                  detalhe da recepção com muito carinho.
                </p>

                {savedRsvp && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                    className="mt-5 w-full p-4 rounded-2xl bg-[#FAF8F3] border border-[#4A5438]/30 text-left text-sm text-[#2D3421]"
                  >
                    <div className="flex items-center gap-2 font-semibold text-[#3B442C]">
                      <CheckCircle2 className="w-4 h-4 text-[#4A5438] shrink-0" />
                      <span>
                        {savedRsvp.attending === 'yes'
                          ? `Presença confirmada para ${savedRsvp.fullName}`
                          : `Resposta registrada para ${savedRsvp.fullName}`}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#5E664F] tabular-nums">
                      {savedRsvp.attending === 'yes'
                        ? `${savedRsvp.guestCount} ${savedRsvp.guestCount === 1 ? 'pessoa' : 'pessoas'} · ${savedRsvp.dietaryNotes}`
                        : 'Sentiremos sua falta neste dia.'}
                    </p>
                  </motion.div>
                )}

                <motion.button
                  type="button"
                  onClick={() => setRsvpOpen(true)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                  className="mt-5 px-8 py-2.5 rounded-full bg-[#4A5438] text-[#FAF8F3] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#3B442C] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5438]"
                >
                  {savedRsvp ? 'Editar Confirmação' : 'Preencher Confirmação'}
                </motion.button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: SMOOTH_EASE }}
                className="w-full mt-10 pointer-events-none"
              >
                <BotanicalGarland variant="bottom" />
              </motion.div>
            </motion.div>
          </section>
        </main>

        {/* SECTION 7: Atmospheric Closing Banner & Quiet Editorial Footer */}
        <footer className="relative overflow-hidden bg-[#262D1B] py-20 sm:py-28 px-5 text-center">
          {!heroImgError && (
            <motion.img
              src={FOOTER_ROSES_IMAGE}
              alt="Pintura a óleo floral de rosas marfim e folhas de oliveira"
              referrerPolicy="no-referrer"
              initial={{ scale: 1.05 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 2.2, ease: SMOOTH_EASE }}
              className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#191F11]/88 via-[#242C19]/68 to-[#3D472D]/82"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, ease: SMOOTH_EASE }}
            className="relative z-10 max-w-xl mx-auto"
          >
            <p className="text-base sm:text-lg leading-relaxed text-[#EFECE2]">
              Você não recebeu este convite por acaso. Neste dia tão especial para nós, queremos muito
              ter você por perto!
            </p>

            <motion.p
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, delay: 0.15, ease: SMOOTH_EASE }}
              className="mt-6 font-script text-5xl sm:text-6xl text-[#FAF8F3] leading-none"
            >
              Esperamos vocês!
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: 0.25, ease: SMOOTH_EASE }}
              className="mt-12 pt-6 border-t border-[#E6E1D3]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs tracking-[0.18em] uppercase text-[#D6D0BE]"
            >
              <span>Ryan &amp; Fran</span>
              <span className="tabular-nums">10 de Outubro de 2026 · Passo Fundo, RS</span>
            </motion.div>
          </motion.div>
        </footer>

        {/* Opening Envelope Animation Overlay */}
        <EnvelopeIntro
          isOpen={introOpen}
          onFadeStart={handleFadeStart}
          onComplete={handleIntroComplete}
        />

        {/* Interactive Modals */}
        <RsvpModal
          open={rsvpOpen}
          onClose={() => setRsvpOpen(false)}
          existingRsvp={savedRsvp}
          onSave={(data) => setSavedRsvp(data)}
        />
        <MapModal open={mapOpen} onClose={() => setMapOpen(false)} />
      </div>
    </MotionConfig>
  );
}
