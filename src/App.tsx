/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  BotanicalGarland,
  CeremonyRingsIllustration,
  ChurchSanctuaryIllustration,
  GoldHeartDivider,
  LeafDivider,
  OliveLeafSprig,
  ReceptionIllustration,
  WhiteRoseCornerSpray,
} from './components/BotanicalIllustrations';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { MapModal } from './components/WeddingModals';
import { WhiteRosePetals } from './components/WhiteRosePetals';

const SITE_BACKGROUND_IMAGE = '/assets/aistudio/Beautiful_White_Rose_Wallpaper____1__f6a9f174.jpg';
const OVAL_PORTRAIT_IMAGE = '/assets/aistudio/Foto_ry_ece7576c.png';

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TIMELINE_EVENTS = [
  {
    time: '18:00h',
    title: 'Recepção dos Convidados',
    description: 'Boas-vindas e acomodação com música suave antes do início da cerimônia',
    Illustration: ReceptionIllustration,
  },
  {
    time: '18:30h',
    title: 'Cerimônia na Igreja Gideões da Fé',
    description: 'Nosso momento de fé, votos e bênção diante de Deus, familiares e amigos',
    Illustration: CeremonyRingsIllustration,
  },
];

export default function App() {
  const [heroImgError, setHeroImgError] = useState(false);
  const [ovalImgError, setOvalImgError] = useState(false);
  const [introOpen, setIntroOpen] = useState(true);
  const [heroVisible, setHeroVisible] = useState(false);

  const [mapOpen, setMapOpen] = useState(false);

  const handleFadeStart = useCallback(() => {
    setHeroVisible(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroOpen(false);
    setHeroVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#ECE9E1] text-[#3C422B] font-editorial selection:bg-[#434B2D] selection:text-[#FAF7F0]">
        {/* Global Fixed White Roses Backdrop (native-width panels on desktop to preserve crisp rose & dewdrop detail) */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {!heroImgError && (
            <>
              {/* Mobile / Portrait: single native-fit photo (<=767px width, zero upscaling) */}
              <img
                src={SITE_BACKGROUND_IMAGE}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="md:hidden w-full h-full object-cover object-center"
              />

              {/* Desktop / Wide Viewports: 3 feathered native-scale panels so 736px width is never stretched blurry */}
              <div className="hidden md:block absolute inset-0">
                <img
                  src={SITE_BACKGROUND_IMAGE}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="absolute inset-y-0 left-0 w-[max(38vw,736px)] h-full object-cover object-[center_20%] -scale-x-100"
                />
                <img
                  src={SITE_BACKGROUND_IMAGE}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="bg-rose-feather-right absolute inset-y-0 right-0 w-[max(38vw,736px)] h-full object-cover object-[center_82%] -scale-x-100"
                />
                <img
                  src={SITE_BACKGROUND_IMAGE}
                  alt=""
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="bg-rose-feather-center absolute inset-y-0 left-1/2 -translate-x-1/2 w-[max(38vw,736px)] h-full object-cover object-center"
                />
              </div>
            </>
          )}
          <div className="absolute inset-0 bg-[#F5EFE2]/8" />
        </div>

        {/* Drifting White Rose Petals Across the Screen */}
        <WhiteRosePetals active={heroVisible} />

        <main className="relative z-10">
          {/* SECTION 1: Hero Printed-Card Invitation Aesthetic (Ivory Parchment + Gold Frame + Floral Corners) */}
          <section
            id="inicio"
            className="relative overflow-hidden py-10 sm:py-16 px-4 sm:px-6"
          >

            <motion.div
              initial={{ opacity: 0.2, y: 20, scale: 0.97 }}
              animate={
                heroVisible
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0.2, y: 20, scale: 0.97 }
              }
              transition={{ duration: 1.5, ease: SMOOTH_EASE }}
              className="relative z-10 max-w-[680px] mx-auto"
            >
              {/* Outer Parchment Stationery Sheet */}
              <div className="relative linen-paper rounded-sm shadow-[0_24px_65px_rgba(67,75,45,0.16)] p-4 sm:p-6 overflow-hidden">
                {/* Delicate Antique-Gold Inner Rectangular Frame (passes beneath corner flowers) */}
                <div
                  className="absolute inset-4 sm:inset-6 border border-[#C1A266] z-10 pointer-events-none"
                  aria-hidden="true"
                />

                {/* Top-Left & Bottom-Right Real White Garden Roses + Eucalyptus + Baby's Breath */}
                <motion.div
                  initial={{ opacity: 0, x: -12, y: -12 }}
                  animate={heroVisible ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -12, y: -12 }}
                  transition={{ duration: 1.4, delay: 0.15, ease: SMOOTH_EASE }}
                  className="absolute top-0 left-0 z-20 pointer-events-none"
                >
                  <WhiteRoseCornerSpray position="top-left" className="w-32 sm:w-64 md:w-76" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 12, y: 12 }}
                  animate={heroVisible ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: 12, y: 12 }}
                  transition={{ duration: 1.4, delay: 0.25, ease: SMOOTH_EASE }}
                  className="absolute bottom-0 right-0 z-20 pointer-events-none"
                >
                  <WhiteRoseCornerSpray position="bottom-right" className="w-32 sm:w-64 md:w-76" />
                </motion.div>

                {/* Invitation Copy Layered Above Flowers */}
                <div className="relative z-30 px-6 sm:px-12 pt-8 pb-10 sm:pt-10 sm:pb-12 flex flex-col items-center text-center">
                  {/* Top-Right Bible Verse (Colossenses 3:14) */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    transition={{ duration: 1.0, delay: 0.2, ease: SMOOTH_EASE }}
                    className="w-full flex justify-end pt-3 sm:pt-0 mb-8"
                  >
                    <div className="max-w-[156px] sm:max-w-[260px] text-right text-[11px] sm:text-[13px] leading-relaxed text-[#4A5138]">
                      <p className="italic">
                        &ldquo;Acima de tudo, porém, revistam-se do amor, que é o elo perfeito de união.&rdquo;
                      </p>
                      <p className="mt-1.5 text-[9px] sm:text-[11px] uppercase tracking-[0.2em] text-[#656C50]">
                        Colossenses 3:14
                      </p>
                    </div>
                  </motion.div>

                  {/* Greeting + CASAMENTO + Heart Divider */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                    transition={{ duration: 1.0, delay: 0.3, ease: SMOOTH_EASE }}
                    className="mt-4 sm:mt-6 flex flex-col items-center"
                  >
                    <p className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#4A5138] leading-relaxed max-w-sm">
                      Com muita alegria e gratidão, convidamos você para o nosso
                    </p>
                    <h1 className="mt-2.5 text-2xl sm:text-[2rem] uppercase tracking-[0.3em] font-medium text-[#A8884B]">
                      Casamento
                    </h1>
                    <GoldHeartDivider className="mt-2.5 mb-5" />
                  </motion.div>

                  {/* Sweeping Script Couple Names: Francieli e Ryan */}
                  <motion.button
                    type="button"
                    onClick={() => scrollToSection('boas-vindas')}
                    aria-label="Ir para a mensagem do convite"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={heroVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
                    whileHover={{ scale: 1.015 }}
                    transition={{ duration: 1.1, delay: 0.4, ease: SMOOTH_EASE }}
                    className="group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99756] rounded-2xl px-4 py-1"
                  >
                    <span className="block font-script text-[4rem] sm:text-[5.25rem] leading-[1.02] text-[#434B2D] transition-colors group-hover:text-[#353C23]">
                      Francieli
                    </span>
                    <span className="my-2 flex items-center justify-center gap-4">
                      <span className="w-12 sm:w-16 h-px bg-[#C1A266]/65" />
                      <span className="text-xs sm:text-sm tracking-[0.26em] uppercase text-[#A8884B]">
                        E
                      </span>
                      <span className="w-12 sm:w-16 h-px bg-[#C1A266]/65" />
                    </span>
                    <span className="block font-script text-[4rem] sm:text-[5.25rem] leading-[1.02] text-[#434B2D] transition-colors group-hover:text-[#353C23]">
                      Ryan
                    </span>
                  </motion.button>

                  {/* Warm Invitation Line */}
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.95, delay: 0.5, ease: SMOOTH_EASE }}
                    className="mt-6 max-w-sm text-sm sm:text-base leading-relaxed text-[#4A5138]"
                  >
                    Será uma honra ter você ao nosso lado neste momento tão especial!
                  </motion.p>

                  <GoldHeartDivider className="my-7" />

                  {/* Signature Quote */}
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.95, delay: 0.68, ease: SMOOTH_EASE }}
                    className="font-script text-[2.35rem] sm:text-[2.85rem] text-[#434B2D] leading-tight"
                  >
                    Juntos, para sempre!
                  </motion.p>

                  {/* Bottom-Left Leaf Sprig & Warm Closing Note */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={heroVisible ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 1.0, delay: 0.78, ease: SMOOTH_EASE }}
                    className="mt-8 w-full flex justify-start"
                  >
                    <div className="max-w-[165px] sm:max-w-[215px] text-center">
                      <OliveLeafSprig className="mb-1.5" />
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#656C50] leading-relaxed">
                        A sua presença torna nosso dia ainda mais especial!
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* SECTION 2: Welcome & Save the Date Keepsake Card */}
          <section id="boas-vindas" className="py-10 sm:py-16 px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.95, ease: SMOOTH_EASE }}
              className="max-w-3xl mx-auto linen-paper rounded-b-[140px] sm:rounded-b-[240px] border border-[#C1A266]/80 shadow-[0_20px_55px_rgba(67,75,45,0.12)] pt-10 sm:pt-14 pb-16 sm:pb-24 px-5 sm:px-10"
            >
              <div className="max-w-2xl mx-auto flex flex-col items-center text-center">
                {/* Top Botanical Garland & Gold-Framed Oval Couple Portrait */}
                <div className="relative w-full flex flex-col items-center">
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9, ease: SMOOTH_EASE }}
                    className="w-full -mb-4 sm:-mb-6 relative z-10 pointer-events-none"
                  >
                    <BotanicalGarland variant="top" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.93 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.0, delay: 0.12, ease: SMOOTH_EASE }}
                    className="group relative z-0 w-48 h-64 sm:w-56 sm:h-76 rounded-[50%] p-1.5 border border-[#C1A266] bg-[#FAF7F0] shadow-md overflow-hidden"
                  >
                    {!ovalImgError ? (
                      <img
                        src={OVAL_PORTRAIT_IMAGE}
                        alt="Francieli e Ryan juntos sorrindo"
                        referrerPolicy="no-referrer"
                        onError={() => setOvalImgError(true)}
                        className="w-full h-full object-cover object-top rounded-[50%] transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full rounded-[50%] bg-gradient-to-b from-[#EDE4D2] to-[#DCD0B8] flex items-center justify-center p-4 text-center">
                        <span className="font-script text-3xl text-[#434B2D]">F &amp; R</span>
                      </div>
                    )}
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, ease: SMOOTH_EASE }}
                  className="flex flex-col items-center"
                >
                  <h2 className="mt-10 font-script text-[2.45rem] sm:text-5xl text-[#434B2D] leading-tight text-balance">
                    Queridos familiares e amigos!
                  </h2>
                  <p className="mt-4 max-w-md text-base sm:text-lg leading-relaxed text-[#4E5640]">
                    Este é o convite oficial para o nosso casamento! Se você o recebeu, é porque faz parte
                    da nossa história e queremos muito celebrar este dia abençoado ao seu lado.
                  </p>

                  <motion.div
                    initial={{ opacity: 0, scaleX: 0.7 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: SMOOTH_EASE }}
                    className="my-8"
                  >
                    <GoldHeartDivider />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.85, delay: 0.15, ease: SMOOTH_EASE }}
                    className="flex flex-col items-center"
                  >
                    <h3 className="font-script text-[2.35rem] sm:text-5xl text-[#434B2D] leading-tight">
                      Save the Date
                    </h3>
                    <p className="mt-2 text-sm sm:text-base italic text-[#656C50]">
                      Aqui começa a nossa eternidade
                    </p>
                    <p className="mt-2 text-sm sm:text-base font-semibold tracking-[0.26em] uppercase text-[#A8884B] tabular-nums">
                      06 / FEVEREIRO / 2027 · 18:30H
                    </p>
                  </motion.div>
                </motion.div>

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
            </motion.div>
          </section>

          {/* SECTION 3: Venue ("Local da Cerimônia") in Framed Ivory Parchment Card */}
          <section id="local" className="py-10 sm:py-16 px-4 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.95, ease: SMOOTH_EASE }}
              className="max-w-3xl mx-auto linen-paper text-[#3C422B] rounded-3xl border border-[#C1A266] shadow-[0_24px_60px_rgba(67,75,45,0.16)] py-14 sm:py-20 px-6 sm:px-12 flex flex-col items-center text-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease: SMOOTH_EASE }}
                className="flex flex-col items-center"
              >
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#A8884B]">
                  Onde Celebraremos
                </p>
                <h2 className="mt-2 font-script text-[2.6rem] sm:text-5xl text-[#434B2D] leading-tight">
                  Local da Cerimônia
                </h2>

                <GoldHeartDivider className="mt-4" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 22, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.0, delay: 0.1, ease: SMOOTH_EASE }}
                className="mt-8 sm:mt-10 w-full"
              >
                <ChurchSanctuaryIllustration />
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
                className="mt-8 px-8 py-3 rounded-full bg-[#434B2D] text-[#FAF7F0] border border-[#C1A266]/60 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] hover:bg-[#353C23] transition-colors shadow-md cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99756]"
              >
                Ver no Mapa
              </motion.button>
            </motion.div>
          </section>

          {/* SECTION 4: Timeline ("Programação") Inside Gold-Framed Arch */}
          <section id="programacao" className="py-10 sm:py-16 px-4 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.95, ease: SMOOTH_EASE }}
              className="relative max-w-2xl lg:max-w-[740px] mx-auto linen-paper text-[#3C422B] rounded-[150px] sm:rounded-[260px] border border-[#C1A266] shadow-[0_24px_60px_rgba(67,75,45,0.14)] pt-10 sm:pt-14 pb-12 sm:pb-16 px-6 sm:px-14 flex flex-col items-center text-center"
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

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: SMOOTH_EASE }}
                className="mt-4 flex flex-col items-center"
              >
                <h2 className="font-script text-[2.6rem] sm:text-5xl text-[#434B2D] leading-tight">
                  Programação
                </h2>
                <GoldHeartDivider className="mt-2" />
              </motion.div>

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
                      <p className="mt-3 text-xl sm:text-2xl font-medium tracking-[0.12em] text-[#434B2D] tabular-nums">
                        {item.time}
                      </p>
                      <h3 className="mt-1 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#A8884B]">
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
        </main>

        {/* SECTION 6: Luminous Floral Closing Banner over the Rose Backdrop */}
        <footer className="relative z-10 py-14 sm:py-20 px-4 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, ease: SMOOTH_EASE }}
            className="max-w-2xl mx-auto linen-paper rounded-3xl border border-[#C1A266] shadow-[0_24px_60px_rgba(67,75,45,0.16)] px-6 sm:px-12 py-12 sm:py-14 text-center"
          >
            <OliveLeafSprig className="mb-4" />

            <p className="text-base sm:text-lg leading-relaxed text-[#4A5138]">
              A sua presença torna nosso dia ainda mais especial. Neste momento único diante de Deus,
              queremos muito ter você por perto!
            </p>

            <motion.p
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, delay: 0.15, ease: SMOOTH_EASE }}
              className="mt-6 font-script text-5xl sm:text-6xl text-[#434B2D] leading-none"
            >
              Juntos, para sempre!
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: 0.25, ease: SMOOTH_EASE }}
              className="mt-8 flex flex-col items-center"
            >
              <GoldHeartDivider className="mb-5 w-44" />
              <span className="font-script text-[2.4rem] sm:text-[2.85rem] text-[#434B2D] leading-none -rotate-2 inline-block">
                Francieli &amp; Ryan
              </span>
              <span className="mt-2 block w-36 h-px bg-gradient-to-r from-transparent via-[#C1A266]/75 to-transparent" />
            </motion.div>
          </motion.div>
        </footer>

        {/* Opening Envelope Animation Overlay */}
        <EnvelopeIntro
          isOpen={introOpen}
          onFadeStart={handleFadeStart}
          onComplete={handleIntroComplete}
        />

        {/* Interactive Modal */}
        <MapModal open={mapOpen} onClose={() => setMapOpen(false)} />
      </div>
    </MotionConfig>
  );
}
