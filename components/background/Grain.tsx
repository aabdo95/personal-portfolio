/**
 * Fixed grain + ambient glow overlay that sits above the particle field but
 * below content. The grain (an inline SVG fractal-noise data URI) breaks up
 * flat gradients so the page never looks "digitally clean"; the radial glows
 * add depth. Purely decorative — pointer-events disabled, aria-hidden.
 */
const GRAIN_SVG = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
     <filter id='n'>
       <feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/>
       <feColorMatrix type='saturate' values='0'/>
     </filter>
     <rect width='100%' height='100%' filter='url(#n)' opacity='0.5'/>
   </svg>`,
);

export function Grain() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Ambient depth glows */}
      <div className="absolute -left-40 top-[-10%] h-[40rem] w-[40rem] rounded-full bg-violet/10 blur-[120px]" />
      <div className="absolute right-[-15%] top-[30%] h-[34rem] w-[34rem] rounded-full bg-cyan/[0.07] blur-[120px]" />
      <div className="absolute bottom-[-10%] left-1/3 h-[30rem] w-[30rem] rounded-full bg-violet/[0.08] blur-[130px]" />

      {/* Vignette to focus the centre */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55))]" />

      {/* Film grain */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,${GRAIN_SVG}")` }}
      />
    </div>
  );
}
