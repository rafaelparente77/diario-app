// ═══════════════════════════════════════════
// ILUSTRAÇÕES SVG — Single-line art
// Inspiradas no Oráculo HouHou
// Temas: náuticos + educacionais + simbólicos
// ═══════════════════════════════════════════
import React from "react";

export function Logo({ size = 28, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color}>
      <rect x="9" y="5" width="30" height="38" rx="2.5" strokeWidth="1.8"/>
      <path d="M9 5C9 5 14.5 7.5 14.5 24C14.5 40.5 9 43 9 43" strokeWidth="1.8"/>
      <line x1="19" y1="14" x2="33" y2="14" strokeWidth="1.2" opacity="0.35" strokeLinecap="round"/>
      <line x1="19" y1="20" x2="31" y2="20" strokeWidth="1.2" opacity="0.35" strokeLinecap="round"/>
      <line x1="19" y1="26" x2="28" y2="26" strokeWidth="1.2" opacity="0.35" strokeLinecap="round"/>
      <circle cx="29" cy="35" r="5.5" strokeWidth="1.3" opacity="0.6"/>
      <path d="M29 30L29 32M29 38L29 40M23.5 35L25.5 35M32.5 35L34.5 35" strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
      <path d="M29 32L30 34.2L29 35.8L28 34.2Z" fill={color} opacity="0.4"/>
      <path d="M3 46Q11 42 19 46Q27 50 35 46Q43 42 48 44" strokeWidth="1.5" strokeLinecap="round" opacity="0.2"/>
    </svg>
  );
}

export function IllustBottle({ size = 120, color = "currentColor" }) {
  return (
    <svg width={size} height={size * 1.17} viewBox="0 0 120 140" fill="none" stroke={color}>
      <path d="M0 110Q15 102 30 110Q45 118 60 110Q75 102 90 110Q105 118 120 110" strokeWidth="1.2" opacity="0.2"/>
      <path d="M0 120Q15 112 30 120Q45 128 60 120Q75 112 90 120Q105 128 120 120" strokeWidth="1" opacity="0.12"/>
      <path d="M45 35L45 90Q45 100 52 100L68 100Q75 100 75 90L75 35" strokeWidth="1.5"/>
      <path d="M50 35L50 20Q50 15 53 15L67 15Q70 15 70 20L70 35" strokeWidth="1.5"/>
      <rect x="51" y="10" width="18" height="7" rx="2" strokeWidth="1.2"/>
      <path d="M52 50C52 45 68 45 68 50L66 80C66 83 54 83 54 80Z" strokeWidth="1" opacity="0.5"/>
      <path d="M82 30L84 26L86 30L90 32L86 34L84 38L82 34L78 32Z" strokeWidth="0.8" opacity="0.3"/>
      <circle cx="36" cy="25" r="1" fill={color} opacity="0.2"/>
      <circle cx="88" cy="50" r="0.8" fill={color} opacity="0.15"/>
    </svg>
  );
}

export function IllustLighthouse({ size = 100, color = "currentColor" }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 100 120" fill="none" stroke={color}>
      <path d="M40 100L45 40L55 40L60 100" strokeWidth="1.3"/>
      <rect x="42" y="30" width="16" height="12" rx="1" strokeWidth="1.3"/>
      <path d="M45 30L50 22L55 30" strokeWidth="1.3"/>
      <path d="M30 36L42 36" strokeWidth="0.8" opacity="0.3" strokeLinecap="round"/>
      <path d="M58 36L70 36" strokeWidth="0.8" opacity="0.3" strokeLinecap="round"/>
      <path d="M33 28L42 33" strokeWidth="0.8" opacity="0.25" strokeLinecap="round"/>
      <path d="M58 33L67 28" strokeWidth="0.8" opacity="0.25" strokeLinecap="round"/>
      <path d="M33 44L42 39" strokeWidth="0.8" opacity="0.25" strokeLinecap="round"/>
      <path d="M58 39L67 44" strokeWidth="0.8" opacity="0.25" strokeLinecap="round"/>
      <path d="M10 108Q25 102 40 108Q55 114 70 108Q85 102 100 108" strokeWidth="1" opacity="0.2"/>
    </svg>
  );
}

export function IllustBookStars({ size = 100, color = "currentColor" }) {
  return (
    <svg width={size} height={size * 0.83} viewBox="0 0 120 100" fill="none" stroke={color}>
      <path d="M20 80L20 25Q60 15 60 25L60 80Q60 72 20 80Z" strokeWidth="1.2"/>
      <path d="M100 80L100 25Q60 15 60 25L60 80Q60 72 100 80Z" strokeWidth="1.2"/>
      <circle cx="45" cy="18" r="1.5" fill={color} opacity="0.25"/>
      <circle cx="70" cy="12" r="1.2" fill={color} opacity="0.2"/>
      <circle cx="55" cy="8" r="1.8" fill={color} opacity="0.3"/>
      <circle cx="80" cy="20" r="1" fill={color} opacity="0.15"/>
      <circle cx="38" cy="5" r="1" fill={color} opacity="0.2"/>
      <path d="M60 3L61 0L62 3L65 4L62 5L61 8L60 5L57 4Z" fill={color} opacity="0.25"/>
    </svg>
  );
}

export function IllustAnchor({ size = 80, color = "currentColor" }) {
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 80 100" fill="none" stroke={color}>
      <circle cx="40" cy="15" r="8" strokeWidth="1.2"/>
      <line x1="40" y1="23" x2="40" y2="80" strokeWidth="1.3"/>
      <path d="M20 65Q20 80 40 80Q60 80 60 65" strokeWidth="1.3"/>
      <line x1="30" y1="40" x2="50" y2="40" strokeWidth="1.3"/>
      <path d="M40 80Q35 88 30 95" strokeWidth="0.8" opacity="0.3"/>
      <path d="M40 80Q42 90 48 96" strokeWidth="0.8" opacity="0.3"/>
      <path d="M40 80Q38 92 40 98" strokeWidth="0.8" opacity="0.25"/>
    </svg>
  );
}

export function IllustMoon({ size = 100, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke={color}>
      <path d="M55 15Q35 15 35 35Q35 55 55 55Q45 45 45 35Q45 25 55 15Z" strokeWidth="1.2"/>
      <circle cx="62" cy="22" r="1" fill={color} opacity="0.2"/>
      <circle cx="70" cy="30" r="0.8" fill={color} opacity="0.15"/>
      <circle cx="48" cy="10" r="0.8" fill={color} opacity="0.2"/>
      <path d="M10 70Q25 62 40 70Q55 78 70 70Q85 62 100 70" strokeWidth="1" opacity="0.25"/>
      <path d="M10 78Q25 70 40 78Q55 86 70 78Q85 70 100 78" strokeWidth="0.8" opacity="0.15"/>
    </svg>
  );
}

export function IllustCompass({ size = 100, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke={color}>
      <circle cx="50" cy="50" r="35" strokeWidth="1"/>
      <circle cx="50" cy="50" r="28" strokeWidth="0.6" opacity="0.3"/>
      <path d="M50 15L53 45L50 50L47 45Z" fill={color} opacity="0.2"/>
      <path d="M50 85L47 55L50 50L53 55Z" strokeWidth="0.8" opacity="0.3"/>
      <path d="M15 50L45 47L50 50L45 53Z" strokeWidth="0.8" opacity="0.3"/>
      <path d="M85 50L55 53L50 50L55 47Z" strokeWidth="0.8" opacity="0.3"/>
      <circle cx="50" cy="50" r="3" fill={color} opacity="0.15"/>
    </svg>
  );
}

// Map illustration name to component
const ILLUST_MAP = {
  "illust-bottle": IllustBottle,
  "illust-lighthouse": IllustLighthouse,
  "illust-book-stars": IllustBookStars,
  "illust-anchor": IllustAnchor,
  "illust-moon": IllustMoon,
  "illust-compass": IllustCompass,
};

export function Illustration({ name, size = 64, color = "currentColor" }) {
  const Comp = ILLUST_MAP[name] || IllustBottle;
  return <Comp size={size} color={color} />;
}

export function BackIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M15 18l-6-6 6-6"/>
    </svg>
  );
}
