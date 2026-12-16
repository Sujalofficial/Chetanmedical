'use client';

import { motion } from 'motion/react';
import { AnimatedGradientText } from '@/components/ui/AnimatedGradientText';
import { OrbitingNode } from '@/components/ui/OrbitingCircles';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  AnimatedSyringeGraphic,
  DualToneCapsuleSvg,
  ScoredTabletSvg,
} from '@/components/MedicalMotionGraphics';

const PARTICLES = [
  { id: 'p1', cx: 145, cy: 96, tx: 245, ty: 54, delay: 0, r: 4.5, color: '#0D9488' },
  { id: 'p2', cx: 145, cy: 102, tx: 252, ty: 100, delay: 0.25, r: 5.5, color: '#157347' },
  { id: 'p3', cx: 145, cy: 108, tx: 245, ty: 146, delay: 0.5, r: 4, color: '#34D399' },
  { id: 'p4', cx: 145, cy: 98, tx: 225, ty: 72, delay: 0.75, r: 3.5, color: '#0F5132' },
  { id: 'p5', cx: 145, cy: 106, tx: 228, ty: 132, delay: 1.0, r: 4, color: '#0D9488' },
];

export default function PharmacyMotionShowcase({ lang }) {
  const tabs =
    lang === 'hi'
      ? [
          { id: 'decomposition', label: 'टैबलेट विघटन (Decomposition)' },
          { id: 'injection', label: 'इंजेक्शन व कोल्ड-चेन' },
          { id: 'orbit', label: 'फार्मास्युटिकल ऑर्बिट' },
        ]
      : [
          { id: 'decomposition', label: 'Tablet Decomposition' },
          { id: 'injection', label: 'Injection & Cold-Chain' },
          { id: 'orbit', label: 'Pharmaceutical Orbit' },
        ];

  const captions = {
    decomposition:
      lang === 'hi'
        ? 'कोटेड टैबलेट का नियंत्रित विघटन और सक्रिय सॉल्ट कणों का प्रवाह — केवल सूचनात्मक दृश्य।'
        : 'Visualizing scored tablet split, active salt particle dispersion, and animated flow beams.',
    injection:
      lang === 'hi'
        ? 'कैलिब्रेटेड सिरिंज प्लंजर गति और तापमान-सुरक्षित कोल्ड-चेन आपूर्ति संकेतक।'
        : 'Calibrated syringe plunger precision with emerald serum flow and sterile cold-chain signal.',
    orbit:
      lang === 'hi'
        ? 'चेतन मेडिकल स्टोर केंद्र के चारों ओर कैप्सूल, टैबलेट और इंजेक्शन श्रेणियों का संतुलित चक्र।'
        : 'Orbiting dosage forms—tablets, capsules, and sterile injectables—around the verified counter hub.',
  };

  return (
    <Card className="relative overflow-hidden rounded-3xl border-[#C6D8CE] bg-gradient-to-br from-card via-[#F4FAF6] to-[#E6F4EC] p-5 sm:p-7">
      <Tabs defaultValue="decomposition" className="w-full">
        <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#0D9488] uppercase">
              {lang === 'hi' ? 'इंटरैक्टिव फार्मा मोशन' : 'Interactive Clinical Motion'}
            </p>
            <h3 className="font-display mt-1 text-xl font-semibold text-foreground sm:text-2xl">
              <AnimatedGradientText>
                {lang === 'hi'
                  ? 'टैबलेट विघटन, इंजेक्शन और सॉल्ट पारदर्शिता'
                  : 'Dosage Precision, Decomposition & Care'}
              </AnimatedGradientText>
            </h3>
          </div>

          <TabsList aria-label="Pharmaceutical animation modes">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="mt-6">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl border border-border bg-card/90 p-4 lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      'radial-gradient(#A7D7BE 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />

                {tab.id === 'decomposition' && (
                  <div className="relative flex w-full items-center justify-center">
                    <svg
                      viewBox="0 0 340 200"
                      className="h-52 w-full max-w-md"
                      fill="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="beamGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#0F5132" stopOpacity="0.1" />
                          <stop offset="50%" stopColor="#0D9488" stopOpacity="0.85" />
                          <stop offset="100%" stopColor="#34D399" stopOpacity="0.1" />
                        </linearGradient>
                      </defs>

                      <path
                        d="M145 100 C185 68, 215 54, 258 54"
                        stroke="#D3E2D8"
                        strokeWidth="2"
                      />
                      <motion.path
                        d="M145 100 C185 68, 215 54, 258 54"
                        stroke="url(#beamGrad)"
                        strokeWidth="2.5"
                        strokeDasharray="36 140"
                        animate={{ strokeDashoffset: [176, 0] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                      />

                      <path
                        d="M145 100 C190 100, 215 100, 258 100"
                        stroke="#D3E2D8"
                        strokeWidth="2"
                      />
                      <motion.path
                        d="M145 100 C190 100, 215 100, 258 100"
                        stroke="url(#beamGrad)"
                        strokeWidth="2.5"
                        strokeDasharray="36 140"
                        animate={{ strokeDashoffset: [176, 0] }}
                        transition={{
                          duration: 2.2,
                          delay: 0.35,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                      />

                      <path
                        d="M145 100 C185 132, 215 146, 258 146"
                        stroke="#D3E2D8"
                        strokeWidth="2"
                      />
                      <motion.path
                        d="M145 100 C185 132, 215 146, 258 146"
                        stroke="url(#beamGrad)"
                        strokeWidth="2.5"
                        strokeDasharray="36 140"
                        animate={{ strokeDashoffset: [176, 0] }}
                        transition={{
                          duration: 2.2,
                          delay: 0.7,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                      />

                      <motion.g
                        animate={{
                          x: [0, -7, -7, 0],
                          rotate: [0, -8, -8, 0],
                        }}
                        transition={{
                          duration: 3.6,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        style={{ originX: '88px', originY: '100px' }}
                      >
                        <path
                          d="M88 54 A46 46 0 0 0 88 146 Z"
                          fill="#FFFFFF"
                          stroke="#0F5132"
                          strokeWidth="2.5"
                        />
                        <path
                          d="M84 62 A38 38 0 0 0 84 138 Z"
                          fill="#EAF3ED"
                        />
                      </motion.g>

                      <motion.g
                        animate={{
                          x: [0, 7, 7, 0],
                          rotate: [0, 8, 8, 0],
                        }}
                        transition={{
                          duration: 3.6,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        style={{ originX: '92px', originY: '100px' }}
                      >
                        <path
                          d="M92 54 A46 46 0 0 1 92 146 Z"
                          fill="#157347"
                          stroke="#0F5132"
                          strokeWidth="2.5"
                        />
                        <path
                          d="M96 63 A37 37 0 0 1 96 137 Z"
                          fill="#0D9488"
                          fillOpacity="0.35"
                        />
                      </motion.g>

                      {PARTICLES.map((p) => (
                        <motion.circle
                          key={p.id}
                          r={p.r}
                          fill={p.color}
                          initial={{ cx: p.cx, cy: p.cy, opacity: 0, scale: 0.4 }}
                          animate={{
                            cx: [p.cx, (p.cx + p.tx) / 2, p.tx],
                            cy: [p.cy, p.cy + (p.ty - p.cy) * 0.4, p.ty],
                            opacity: [0, 0.95, 0],
                            scale: [0.4, 1.15, 0.5],
                          }}
                          transition={{
                            duration: 2.4,
                            delay: p.delay,
                            repeat: Infinity,
                            ease: 'easeOut',
                          }}
                        />
                      ))}

                      <g>
                        <rect
                          x="256"
                          y="38"
                          width="66"
                          height="32"
                          rx="10"
                          fill="#EAF3ED"
                          stroke="#0F5132"
                          strokeWidth="1.5"
                        />
                        <text
                          x="289"
                          y="58"
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="700"
                          fill="#0F5132"
                        >
                          Active Salt
                        </text>

                        <rect
                          x="256"
                          y="84"
                          width="66"
                          height="32"
                          rx="10"
                          fill="#E6F4F1"
                          stroke="#0D9488"
                          strokeWidth="1.5"
                        />
                        <text
                          x="289"
                          y="104"
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="700"
                          fill="#0D9488"
                        >
                          Release
                        </text>

                        <rect
                          x="256"
                          y="130"
                          width="66"
                          height="32"
                          rx="10"
                          fill="#EAF3ED"
                          stroke="#157347"
                          strokeWidth="1.5"
                        />
                        <text
                          x="289"
                          y="150"
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="700"
                          fill="#157347"
                        >
                          Batch Check
                        </text>
                      </g>
                    </svg>
                  </div>
                )}

                {tab.id === 'injection' && (
                  <div className="relative flex w-full flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
                    <div className="relative flex items-center justify-center rounded-2xl border border-input bg-background p-5">
                      <motion.div
                        animate={{ scale: [1, 1.04, 1] }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        <AnimatedSyringeGraphic className="h-36 w-32" />
                      </motion.div>
                    </div>

                    <div className="space-y-3 text-left">
                      <div className="rounded-xl border border-[#BBD6C6] bg-secondary px-4 py-2.5">
                        <p className="text-[11px] font-bold tracking-wider text-primary uppercase">
                          {lang === 'hi'
                            ? 'तापमान नियंत्रण'
                            : 'Cold-Chain Indicator'}
                        </p>
                        <p className="font-mono-tabular mt-0.5 text-lg font-bold text-foreground">
                          2°C – 8°C
                        </p>
                      </div>
                      <div className="rounded-xl border border-input bg-card px-4 py-2.5">
                        <p className="text-[11px] font-bold tracking-wider text-[#0D9488] uppercase">
                          {lang === 'hi'
                            ? 'बैच व समाप्ति जांच'
                            : 'Sterile Vial Protocol'}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                          {lang === 'hi'
                            ? 'केवल वैध प्रिस्क्रिप्शन पर काउंटर वितरण'
                            : 'Counter-verified against physical prescription'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {tab.id === 'orbit' && (
                  <div className="relative flex h-64 w-full items-center justify-center">
                    <div className="pointer-events-none absolute h-36 w-36 rounded-full border border-dashed border-[#A7D7BE]" />
                    <div className="pointer-events-none absolute h-56 w-56 rounded-full border border-border" />

                    <div className="z-10 flex h-20 w-20 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F5132] to-[#0D9488] text-white shadow-md">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6V4z"
                          fill="currentColor"
                        />
                      </svg>
                      <span className="mt-1 text-[9px] font-bold tracking-wider uppercase">
                        CHETAN
                      </span>
                    </div>

                    <OrbitingNode radius={72} duration={16} angle={0}>
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-input bg-card shadow-xs">
                        <ScoredTabletSvg className="h-7 w-7" />
                      </div>
                    </OrbitingNode>
                    <OrbitingNode radius={72} duration={16} angle={180}>
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-input bg-card shadow-xs">
                        <DualToneCapsuleSvg className="h-6 w-9" />
                      </div>
                    </OrbitingNode>

                    <OrbitingNode radius={112} duration={24} angle={60} reverse>
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#BBD6C6] bg-secondary shadow-xs">
                        <AnimatedSyringeGraphic className="h-8 w-8" />
                      </div>
                    </OrbitingNode>
                    <OrbitingNode radius={112} duration={24} angle={240} reverse>
                      <Badge variant="outline" className="px-2.5 py-1 text-[10px] font-bold text-primary shadow-xs">
                        Rx
                      </Badge>
                    </OrbitingNode>
                  </div>
                )}
              </div>

              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-2xl border border-border bg-card/90 p-5">
                  <Badge variant="secondary" className="text-[10px] uppercase">
                    {lang === 'hi' ? 'मोशन सारांश' : 'Active Visualization'}
                  </Badge>
                  <p className="mt-3 text-sm leading-relaxed text-[#2F3E35]">
                    {captions[tab.id]}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border bg-card/90 p-4">
                    <p className="font-display text-2xl font-semibold text-primary">
                      {lang === 'hi' ? 'साप्ताहिक' : 'Weekly'}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {lang === 'hi' ? 'स्टॉक अद्यतन चक्र' : 'Stock Disclosure Cycle'}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-card/90 p-4">
                    <p className="font-display text-2xl font-semibold text-[#0D9488]">
                      UP FSDA
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {lang === 'hi' ? 'पारदर्शी सूचना संरचना' : 'Public Compliance Structure'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </Card>
  );
}
