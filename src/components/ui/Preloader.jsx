import { useRef, useState } from 'react';
import solarisLogo from '../../assets/solaris_logo.png';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';

/**
 * Cinematic logo-formation loader that plays on initial site open.
 */
export default function Preloader() {
  const [visible, setVisible] = useState(true);

  const overlayRef = useRef(null);
  const horizonRef = useRef(null);
  const waveTopRef = useRef(null);
  const waveBottomRef = useRef(null);
  const sunRef = useRef(null);
  const raysRef = useRef(null);
  const stageVectorRef = useRef(null);
  const logoWrapRef = useRef(null);
  const captionRef = useRef(null);

  useGSAP(
    () => {
      if (!visible || !overlayRef.current) return;

      const topLen = waveTopRef.current?.getTotalLength?.() || 180;
      const bottomLen = waveBottomRef.current?.getTotalLength?.() || 160;
      const horizLen = horizonRef.current?.getTotalLength?.() || 220;
      const rayNodes = raysRef.current?.querySelectorAll('line') || [];

      gsap.set(horizonRef.current, { strokeDasharray: horizLen, strokeDashoffset: horizLen });
      gsap.set(waveTopRef.current, { strokeDasharray: topLen, strokeDashoffset: topLen });
      gsap.set(waveBottomRef.current, { strokeDasharray: bottomLen, strokeDashoffset: bottomLen });
      gsap.set(sunRef.current, { y: 34, opacity: 0.9 });
      gsap.set(rayNodes, { scaleY: 0, opacity: 0, transformOrigin: 'center bottom' });
      gsap.set(logoWrapRef.current, { opacity: 0, scale: 0.94, y: 8 });
      gsap.set(captionRef.current, { opacity: 0, y: 6 });

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          setVisible(false);
          ScrollTrigger.refresh();
        },
      });

      tl.to(horizonRef.current, { strokeDashoffset: 0, duration: 0.34 })
        .to(
          [waveTopRef.current, waveBottomRef.current],
          { strokeDashoffset: 0, duration: 0.42, stagger: 0.08 },
          '-=0.2'
        )
        .to(sunRef.current, { y: 0, duration: 0.38 }, '-=0.26')
        .to(
          rayNodes,
          { scaleY: 1, opacity: 1, duration: 0.24, stagger: 0.03 },
          '-=0.22'
        )
        .to(
          stageVectorRef.current,
          { opacity: 0, scale: 0.92, duration: 0.25 },
          '+=0.05'
        )
        .to(
          logoWrapRef.current,
          { opacity: 1, scale: 1, y: 0, duration: 0.34 },
          '-=0.18'
        )
        .to(
          captionRef.current,
          { opacity: 1, y: 0, duration: 0.24 },
          '-=0.22'
        )
        .to(
          overlayRef.current,
          { yPercent: -100, duration: 0.46, ease: 'power3.inOut', force3D: true },
          '+=0.12'
        );
    },
    { scope: overlayRef, dependencies: [visible] }
  );

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream-gradient px-4"
    >
      <div className="relative flex flex-col items-center justify-center">
        <svg
          ref={stageVectorRef}
          width="176"
          height="104"
          viewBox="0 0 176 104"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-2"
        >
          <defs>
            <clipPath id="loader-sun-clip">
              <rect x="44" y="10" width="88" height="48" />
            </clipPath>
          </defs>

          <g ref={raysRef}>
            <line x1="88" y1="8" x2="88" y2="17" stroke="#FAB91C" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="65" y1="14" x2="71" y2="21" stroke="#FAB91C" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="111" y1="14" x2="105" y2="21" stroke="#FAB91C" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="48" y1="29" x2="56" y2="33" stroke="#FAB91C" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="128" y1="29" x2="120" y2="33" stroke="#FAB91C" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="42" y1="47" x2="51" y2="47" stroke="#FAB91C" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="134" y1="47" x2="125" y2="47" stroke="#FAB91C" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          <g clipPath="url(#loader-sun-clip)">
            <path ref={sunRef} d="M62 58a26 26 0 0 1 52 0H62Z" fill="#FAB91C" />
          </g>

          <path
            ref={horizonRef}
            d="M16 58H160"
            stroke="#2B79BA"
            strokeOpacity="0.22"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            ref={waveTopRef}
            d="M22 66C48 57 76 62 96 67C118 72 140 69 156 59"
            stroke="#2B79BA"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            ref={waveBottomRef}
            d="M34 79C58 70 82 74 102 79C122 83 139 81 150 74"
            stroke="#4BA3D6"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>

        <div
          ref={logoWrapRef}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="rounded-[8px] bg-white border border-hairline px-5 py-2.5 shadow-subtle">
            <div className="w-[154px] h-[98px] overflow-hidden bg-white">
              <img
                src={solarisLogo}
                alt="Solaris Holidays"
                className="h-full w-full object-cover object-[50%_35%]"
              />
            </div>
          </div>
        </div>
      </div>

      <p ref={captionRef} className="mt-5 text-sm font-medium text-ink-secondary">
        Guided tours and coastal holidays
      </p>
    </div>
  );
}
