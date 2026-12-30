import React from "react";
import { STUTI_L } from "./stuti-i18n";
import { STUTI_FAVS, STUTI_FAVS_WEEK } from "./stuti-store";

/* ============================================================
   STUTI — icons + shared primitives
   Line icons, generously stroked for legibility at a glance.
   Exposed on window for the other Babel scripts.
   ============================================================ */

/* Pigment miniatures: a glyph that carries both renderings — the ink line
   (.g-ink) and the full-colour miniature (.g-pig). stuti-pigment.css shows one
   or the other from data-pigment, so the Ink tweak needs no re-render. */
function pig2(p, ink, pigment) {
  return <svg {...p} className="has-pig"><g className="g-ink">{ink}</g><g className="g-pig" stroke="none">{pigment}</g></svg>;
}
const PIG_C = {
  gold: "oklch(0.62 0.12 80)", goldPale: "oklch(0.9 0.05 85)", goldMid: "oklch(0.84 0.07 80)", goldInk: "oklch(0.52 0.1 75)",
  rose: "oklch(0.68 0.13 15)", rosePale: "oklch(0.78 0.1 15)", roseInk: "oklch(0.53 0.14 18)",
  verm: "oklch(0.55 0.13 42)", peacock: "oklch(0.6 0.09 215)", peacockInk: "oklch(0.44 0.09 220)",
  /* the learn glyph's orange: the warm family's mid step, between the gold of
     ornament (hue 80) and the vermilion of kuṅkuma (42), so the spark sits in
     the same palette without reading as the nomu's deep red bloom */
  amber: "oklch(0.67 0.14 62)", amberInk: "oklch(0.5 0.12 58)",
  leaf: "oklch(0.62 0.1 145)", leafInk: "oklch(0.48 0.09 145)", glint: "oklch(0.88 0.09 85)",
};
function Icon({ name, size = 24, stroke = 2, filled = false }) {
  const p = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: stroke,
    strokeLinecap: "round", strokeLinejoin: "round",
  };
  const C = PIG_C;
  /* the lotus bud is retired everywhere; the hibiscus stands in (user, 30 Dec 2026) */
  switch (name === "lotus" ? "flower" : name) {
    case "back":   return <svg {...p}><path d="M15 5l-7 7 7 7" /></svg>;
    case "arrow":  return <svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
    case "home":   return pig2(p,
      <React.Fragment><path d="M4 11l8-7 8 7" /><path d="M6 10v9h12v-9" /></React.Fragment>,
      <React.Fragment><path d="M6 10.5v8.5h12v-8.5z" fill={C.goldPale} stroke={C.goldInk} strokeWidth="1.5" /><path d="M3.6 11.2L12 4l8.4 7.2" fill="none" stroke={C.verm} strokeWidth="2.2" /><path d="M10.4 19v-4.6a1.6 1.6 0 0 1 3.2 0V19z" fill={C.gold} /></React.Fragment>);
    case "grid":   return pig2(p,
      <React.Fragment><rect x="3.5" y="3.5" width="7" height="7" rx="2" /><rect x="13.5" y="3.5" width="7" height="7" rx="2" /><rect x="3.5" y="13.5" width="7" height="7" rx="2" /><rect x="13.5" y="13.5" width="7" height="7" rx="2" /></React.Fragment>,
      <React.Fragment><rect x="3.5" y="3.5" width="7" height="7" rx="2" fill={C.gold} /><rect x="13.5" y="3.5" width="7" height="7" rx="2" fill={C.rose} /><rect x="3.5" y="13.5" width="7" height="7" rx="2" fill={C.peacock} /><rect x="13.5" y="13.5" width="7" height="7" rx="2" fill={C.verm} /></React.Fragment>);
    case "book":   return pig2(p,
      <React.Fragment><path d="M4 5.5A2 2 0 0 1 6 4h5v15H6a2 2 0 0 0-2 1.2z" /><path d="M20 5.5A2 2 0 0 0 18 4h-5v15h5a2 2 0 0 1 2 1.2z" /></React.Fragment>,
      <React.Fragment><path d="M4 5.5A2 2 0 0 1 6 4h5v15H6a2 2 0 0 0-2 1.2z" fill={C.goldPale} stroke={C.goldInk} strokeWidth="1.5" /><path d="M20 5.5A2 2 0 0 0 18 4h-5v15h5a2 2 0 0 1 2 1.2z" fill={C.goldMid} stroke={C.goldInk} strokeWidth="1.5" /><path d="M8.2 4.4v8l1.7-1.5 1.7 1.5v-8z" fill={C.roseInk} /></React.Fragment>);
    case "play":   return <svg {...p} fill="currentColor" stroke="none"><path d="M8 5.5v13l11-6.5z" /></svg>;
    case "pause":  return <svg {...p} fill="currentColor" stroke="none"><rect x="6.5" y="5.5" width="3.6" height="13" rx="1.2" /><rect x="13.9" y="5.5" width="3.6" height="13" rx="1.2" /></svg>;
    case "next":   return <svg {...p}><path d="M7 5l7 7-7 7" /><path d="M17 5v14" /></svg>;
    case "prev":   return <svg {...p}><path d="M17 5l-7 7 7 7" /><path d="M7 5v14" /></svg>;
    case "sun":    return <svg {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" /></svg>;
    case "moon":   return <svg {...p}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.3 6.3 0 0 0 10.5 10.5z" /></svg>;
    case "diya":   return pig2(p,
      <React.Fragment><path d="M4 15.5h16c-.6 3-3.8 5-8 5s-7.4-2-8-5z" fill={filled ? "color-mix(in oklab, currentColor 22%, transparent)" : "none"} />{filled && <path d="M12 12.8c1.5-1.1 2.3-2.4 2.3-4 0-1.5-1-2.9-2.3-4.3-1.3 1.4-2.3 2.8-2.3 4.3 0 1.6.8 2.9 2.3 4z" fill="currentColor" stroke="none" />}{!filled && <path d="M12 13v-1.6" />}</React.Fragment>,
      <React.Fragment>{filled && <path className="diya-flame" d="M12 12.8c1.5-1.1 2.3-2.4 2.3-4 0-1.5-1-2.9-2.3-4.3-1.3 1.4-2.3 2.8-2.3 4.3 0 1.6.8 2.9 2.3 4z" fill={C.gold} stroke="oklch(0.5 0.11 75)" strokeWidth="1.1" strokeLinejoin="round" />}{filled && <path d="M12 11.2c.7-.6 1.1-1.2 1.1-2 0-.7-.5-1.4-1.1-2.1-.6.7-1.1 1.4-1.1 2.1 0 .8.4 1.4 1.1 2z" fill={C.glint} stroke="none" />}{!filled && <path d="M12 13.2v-2" fill="none" stroke="oklch(0.42 0.05 60)" strokeWidth="1.4" strokeLinecap="round" />}<path d="M4 15.5h16c-.6 3-3.8 5-8 5s-7.4-2-8-5z" fill={filled ? C.verm : "oklch(0.82 0.04 50)"} stroke="oklch(0.42 0.11 40)" strokeWidth="1.2" strokeLinejoin="round" />{filled && <path d="M6.2 15.5h11.6c-.5 1.1-1.4 1.9-2.6 2.4H8.8c-1.2-.5-2.1-1.3-2.6-2.4z" fill="oklch(0.66 0.13 45)" stroke="none" />}</React.Fragment>);
    case "lotus":  return pig2(p,
      <React.Fragment><path d="M12 20c-4 0-7-2.4-7-5.5 0 0 2.6.3 4.4 1.7M12 20c4 0 7-2.4 7-5.5 0 0-2.6.3-4.4 1.7" /><path d="M12 20c-2.3 0-3.8-2.4-3.8-5.2 0-2.6 1.7-4.8 3.8-6.3 2.1 1.5 3.8 3.7 3.8 6.3C15.8 17.6 14.3 20 12 20z" /></React.Fragment>,
      <React.Fragment><path d="M12 20c-4 0-7-2.4-7-5.5 0 0 2.6.3 4.4 1.7z" fill={C.leaf} stroke={C.leafInk} strokeWidth="1.2" /><path d="M12 20c4 0 7-2.4 7-5.5 0 0-2.6.3-4.4 1.7z" fill={C.leaf} stroke={C.leafInk} strokeWidth="1.2" /><path d="M12 9.6c0-2.6-1-4.6-2.7-4.6S6.6 7.5 8 9.7 12 14 12 14z" fill={C.rosePale} stroke={C.roseInk} strokeWidth="1.2" /><path d="M12 9.6c0-2.6 1-4.6 2.7-4.6S17.4 7.5 16 9.7 12 14 12 14z" fill={C.rosePale} stroke={C.roseInk} strokeWidth="1.2" /><path d="M12 20c-2.3 0-3.8-2.4-3.8-5.2 0-2.6 1.7-4.8 3.8-6.3 2.1 1.5 3.8 3.7 3.8 6.3C15.8 17.6 14.3 20 12 20z" fill={C.rose} stroke={C.roseInk} strokeWidth="1.4" /></React.Fragment>);
    case "mala":   return pig2(p,
      <React.Fragment><circle cx="12" cy="4.6" r="1.7" /><circle cx="17.4" cy="6.9" r="1.7" /><circle cx="19.6" cy="12.2" r="1.7" /><circle cx="17.3" cy="17.5" r="1.7" /><circle cx="6.6" cy="6.9" r="1.7" /><circle cx="4.4" cy="12.2" r="1.7" /><circle cx="6.7" cy="17.5" r="1.7" /><circle cx="12" cy="19.6" r="2.2" /></React.Fragment>,
      <React.Fragment><g fill={C.verm}><circle cx="12" cy="4.6" r="1.9" /><circle cx="17.4" cy="6.9" r="1.9" /><circle cx="19.6" cy="12.2" r="1.9" /><circle cx="17.3" cy="17.5" r="1.9" /><circle cx="6.6" cy="6.9" r="1.9" /><circle cx="4.4" cy="12.2" r="1.9" /><circle cx="6.7" cy="17.5" r="1.9" /></g><circle cx="12" cy="19.4" r="2.5" fill={C.gold} stroke={C.goldInk} strokeWidth="1.2" /><path d="M12 21.9v1.6" stroke={C.goldInk} strokeWidth="1.3" strokeLinecap="round" /></React.Fragment>);
    case "repeat": return <svg {...p}><path d="M17 3l3 3-3 3" /><path d="M20 6H8a4 4 0 0 0-4 4v1" /><path d="M7 21l-3-3 3-3" /><path d="M4 18h12a4 4 0 0 0 4-4v-1" /></svg>;
    case "speed":  return <svg {...p}><path d="M12 14l4-4" /><path d="M5.5 18.5a9 9 0 1 1 13 0" /></svg>;
    case "text":   return <svg {...p}><path d="M5 6h14M5 6V5M9 6v13M7 19h4" /><path d="M14 11h6M17 11v8M15.5 19h3" /></svg>;
    case "pace-point": return <svg {...p}><circle cx="4.5" cy="12" r="2.2" fill="currentColor" /><path d="M10 12h10" /><path d="M10 6h10M10 18h10" opacity=".4" /></svg>;
    case "pace-scroll": return <svg {...p}><path d="M7 6l5 5 5-5" /><path d="M7 13l5 5 5-5" /></svg>;
    case "md-book":  return <svg {...p} strokeWidth="1.15"><path d="M2.5 6.2C5 4.6 9.5 4.4 12 7.6c2.5-3.2 7-3 9.5-1.4v11.6c-2.5-1.2-7-1.2-9.5 1.6-2.5-2.8-7-2.8-9.5-1.6z" /><path d="M12 7.6v11.8" /></svg>;
    case "md-scroll": return <svg {...p} strokeWidth="1.15"><path d="M5.5 16.5V6a3 3 0 0 1 3-3h11.3a2 2 0 0 1 0 4H17" /><path d="M17 4.8V18a3 3 0 0 1-3 3H4.8a2.25 2.25 0 0 1 0-4.5h.7" /><path d="M8.5 8h5.5M8.5 11.5h5.5M8.5 15h5.5" /></svg>;
    case "md-diya":  return <svg {...p} strokeWidth="1.15"><path d="M12 2.5C10.8 5 9 6.6 9 9a3 3 0 0 0 6 0c0-2.4-1.8-4-3-6.5z" /><path d="M12 9.5V14" /><path d="M2.5 14h19c-.9 4.5-4.8 7.5-9.5 7.5S3.4 18.500 2.5 14z" /><path d="M3 15.2c1 1.3 2.7 1.8 4.4 1.8 2.6 0 4.6-1.4 4.6-3 0 1.6 2 3 4.6 3 1.7 0 3.4-.5 4.4-1.8" /></svg>;
    case "md-kalash": return <svg {...p} strokeWidth="1.15"><path d="M12 1.6C10.6 3.4 9.7 4.8 9.7 6.4c0 1.2.5 2.1 1.1 2.6h2.4c.6-.5 1.1-1.4 1.1-2.6 0-1.6-.9-3-2.3-4.8z" /><path d="M9.8 9C8.8 6.600 6.9 5 4.2 5c1.2 1.6 2 4 4 4M14.2 9c1-2.4 2.9-4 5.6-4-1.2 1.600-2 4-4 4" /><rect x="7" y="9" width="10" height="2.4" rx="1.2" /><path d="M8.5 11.4C6 12.6 4.8 14.4 4.8 16.400c0 2.100 1.100 3.600 3 4.700l.4 1.100h7.6l.4-1.100c1.900-1.100 3-2.600 3-4.700 0-2-1.200-3.800-3.700-5" /><path d="M12 14.2V19M9.600 16.600h4.8M12 14.2h2.4M14.4 16.600V19M12 19H9.600M9.600 16.600v-2.4" strokeWidth="0.95" /></svg>;
    case "md-dana":  return <svg {...p} viewBox="180 165 940 940" strokeWidth="45"><path d="M222 446C255 440 285 455 289 478L248 612C240 628 215 628 197 621M289 490C320 494 345 484 395 485C430 487 450 500 505 540C530 555 575 562 595 575C612 588 612 620 590 632C570 645 530 635 495 620C475 610 455 600 437 590M255 615C300 615 325 630 370 655C420 685 450 708 490 712C540 708 640 690 700 672C735 660 758 645 755 625C752 612 735 612 722 622M486 472H818C815 555 752 620 655 622C640 622 625 621 615 618M486 472C488 495 494 520 508 540M524 462C530 432 555 413 585 413C612 413 636 432 648 458C660 432 690 413 718 413C750 413 772 432 778 462M596 408C602 383 624 367 652 367C678 367 702 383 708 408M1038 722C985 690 950 672 912 674C870 676 840 715 790 730H735C712 735 702 752 712 768C722 785 755 795 800 790C825 785 848 778 866 769M712 787C660 775 630 752 595 752C580 752 570 760 570 768M730 800C700 800 680 796 650 785C600 766 575 765 550 772C532 780 532 800 545 812C580 845 640 880 700 895C740 908 790 908 830 890C865 875 885 850 930 843C960 838 985 842 1005 848M550 772C585 785 640 830 712 837M1102 706C1075 695 1045 705 1038 725L1012 860C1015 885 1045 893 1074 890" /></svg>;
    case "check":  return <svg {...p}><path d="M5 12.5l4.5 4.5L19 7" /></svg>;
    case "lock":   return <svg {...p}><rect x="4.5" y="10.5" width="15" height="10" rx="2.4" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg>;
    case "mail":   return <svg {...p}><rect x="3" y="5.5" width="18" height="13" rx="2.4" /><path d="M4 7l8 6 8-6" /></svg>;
    case "phone":  return <svg {...p}><rect x="6.5" y="2.5" width="11" height="19" rx="2.6" /><path d="M10.6 18.6h2.8" /></svg>;
    case "bell":   return <svg {...p}><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6z" /><path d="M10 19a2 2 0 0 0 4 0" /></svg>;
    case "spark":  return pig2(p,
      <path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6z" />,
      <React.Fragment><path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6z" fill={C.amber} stroke={C.amberInk} strokeWidth="1.3" /><path d="M12 7.4l.8 2.1 2.1.5-2.1.5-.8 2.1-.8-2.1-2.1-.5 2.1-.5z" fill={C.glint} /><circle cx="18.6" cy="4.6" r="1.2" fill={C.gold} /></React.Fragment>);
    /* the six seasons' glyphs (user, 30 Dec 2026) */
    /* the ayana: the sun sliding along the meridian line — down in Dakṣiṇāyana, up in Uttarāyaṇa */
    case "ayana-down":
    case "ayana-up": return <svg {...p} style={{ overflow: "visible" }}><path d="M12 1.5v21" strokeWidth="1.1" strokeDasharray="1.4 2" opacity="0.6" /><g className={"ayana-sun " + name}><circle cx="12" cy="12" r="3.6" fill="#F0B429" stroke="#C98A1E" strokeWidth="0.8" />{[0, 45, 90, 135, 180, 225, 270, 315].map((d) => <path key={d} d="M12 7.2V4.8" stroke="#E39A1E" strokeWidth="1.7" strokeLinecap="round" transform={"rotate(" + d + " 12 12)"} />)}</g></svg>;
    /* sunrise and sunset: the sun climbing out of, or sinking into, the horizon */
    case "sunrise":
    case "sunset": return <svg {...p} style={{ overflow: "visible" }}><defs><clipPath id={"hz-" + name}><rect x="0" y="-6" width="24" height="23" /></clipPath></defs><g clipPath={"url(#hz-" + name + ")"}><g className={"hz-sun hz-" + name}><circle cx="12" cy="16" r="4.6" fill="currentColor" stroke="none" /><path className="hz-rays" d="M12 8.6V7M6.8 10.8l-1.1-1.1M17.2 10.8l1.1-1.1M4.6 16H3M21 16h-1.6" strokeWidth="1.5" /></g></g><path d="M2 17h20" strokeWidth="1.6" /><path d="M6 20h12" strokeWidth="1.2" opacity="0.55" /></svg>;
    /* Rāhu kāla: the shadow Rāhu sliding across the sun and away */
    case "rahu": return <svg {...p} style={{ overflow: "visible" }}><defs><clipPath id="rahu-clip"><circle cx="12" cy="12" r="6" /></clipPath></defs><circle cx="12" cy="12" r="6" fill="#F0B429" stroke="none" /><g clipPath="url(#rahu-clip)"><circle className="rahu-shadow" cx="12" cy="12" r="6.2" fill="#3B2F3A" stroke="none" /></g><circle className="rahu-corona" cx="12" cy="12" r="8.4" strokeWidth="1" strokeDasharray="1.2 2.2" /></svg>;
    /* Yamagaṇḍa: Yama's daṇḍa, swaying like a pendulum */
    case "yama": return <svg {...p} style={{ overflow: "visible" }}><g className="yama-staff"><path d="M12 3v14" strokeWidth="1.8" /><circle cx="12" cy="19" r="2.6" fill="#7A4A8C" stroke="none" /><path d="M9.5 5.5h5" strokeWidth="1.4" /></g><path d="M8 3h8" strokeWidth="1.2" opacity="0.5" /></svg>;
    /* Gulika: Śani's son, a dark planet with its ring turning */
    case "gulika": return <svg {...p} style={{ overflow: "visible" }}><circle cx="12" cy="12" r="4.4" fill="#4A4F6A" stroke="none" /><g className="gulika-ring"><ellipse cx="12" cy="12" rx="9" ry="3" strokeWidth="1.2" transform="rotate(-20 12 12)" /><circle cx="20.4" cy="9" r="1.2" fill="currentColor" stroke="none" /></g></svg>;
    /* Brahma muhūrta: the dawn star, fading as the first light grows beneath it */
    case "brahma": return <svg {...p} style={{ overflow: "visible" }}><path className="brahma-dawn" d="M3 19a9 6 0 0 1 18 0z" fill="#F2B880" stroke="none" /><path d="M2.5 19h19" strokeWidth="1.4" /><path className="brahma-star" d="M12 3l1.3 3.4L16.7 7.7l-3.4 1.3L12 12.4l-1.3-3.4L7.3 7.7l3.4-1.3z" fill="#F0C64A" stroke="none" /></svg>;
    /* Abhijit: the midday sun at its height, its rays breathing */
    case "abhijit": return <svg {...p} style={{ overflow: "visible" }}><path d="M12 22V15" strokeWidth="1" strokeDasharray="1.2 1.8" opacity="0.6" /><g className="abhijit-rays">{[0, 45, 90, 135, 180, 225, 270, 315].map((d) => <path key={d} d="M12 4.2V2.4" stroke="#E39A1E" strokeWidth="1.6" strokeLinecap="round" transform={"rotate(" + d + " 12 8.5)"} />)}</g><circle cx="12" cy="8.5" r="3.4" fill="#F0B429" stroke="#C98A1E" strokeWidth="0.8" /></svg>;
    /* Varjyam: an hourglass, its sand running down and the glass turning over */
    case "varjyam": return <svg {...p} style={{ overflow: "visible" }}><g className="varjyam-glass"><path d="M7 3h10M7 21h10" strokeWidth="1.6" /><path d="M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9" strokeWidth="1.2" /><path className="varjyam-top" d="M9.6 6h4.8c-.6 2-2.4 3-2.4 4.6C12 9 10.2 8 9.6 6z" fill="#A8635A" stroke="none" /><path className="varjyam-bot" d="M9 20c.4-2.4 3-3 3-4.4 0 1.4 2.6 2 3 4.4z" fill="#A8635A" stroke="none" /></g></svg>;
    /* moonrise and moonset: a crescent climbing out of, or sinking into, the horizon */
    case "moonrise":
    case "moonset": return <svg {...p} style={{ overflow: "visible" }}><defs><clipPath id={"hz-" + name}><rect x="0" y="-6" width="24" height="23" /></clipPath></defs><g clipPath={"url(#hz-" + name + ")"}><g className={"hz-sun hz-" + (name === "moonrise" ? "sunrise" : "sunset")}>{/* a plain crescent, drawn as one shape so it moves whole (user, 30 Dec 2026) */}<g transform={name === "moonset" ? "translate(0 -5)" : undefined}><path d="M13.2 7.2a6 6 0 1 0 6.2 8.6a4.9 4.9 0 1 1 -6.2 -8.6z" fill="#E9DFB8" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" /></g></g></g><path d="M2.5 17h19" strokeWidth="1.6" /><path d="M6 20.5h12" strokeWidth="1.2" opacity="0.6" /></svg>;
    /* the saṃvatsara: the wheel of sixty years turning, this year's mark lit at the top */
    case "samvat": return <svg {...p} style={{ overflow: "visible" }}><g className="samvat-wheel">{Array.from({ length: 12 }, (_, i) => <path key={i} d="M12 3.2v1.6" strokeWidth="1.3" transform={"rotate(" + i * 30 + " 12 12)"} />)}<circle cx="12" cy="12" r="6.4" strokeWidth="1.2" /></g><circle className="samvat-now" cx="12" cy="3.8" r="2" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" /></svg>;
    case "snow":   return <svg {...p}><path d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5" /><path d="M9.6 4.2L12 6.4l2.4-2.2M9.6 19.8L12 17.6l2.4 2.2M4.4 10.6l3.1-.9-.7-3.1M19.6 13.4l-3.1.9.7 3.1M4.4 13.4l3.1.9-.7 3.1M19.6 10.6l-3.1-.9.7-3.1" /></svg>;
    case "rain":   return <svg {...p}><path d="M7 15.5a4 4 0 0 1-.4-8A5.5 5.5 0 0 1 17 8a3.8 3.8 0 0 1 .3 7.5z" /><path d="M8.5 18.5l-1 2.5M12.5 18.5l-1 2.5M16.5 18.5l-1 2.5" /></svg>;
    case "leaf":   return <svg {...p}><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z" /><path d="M5 19l8-8" /></svg>;
    case "warn":   return <svg {...p}><path d="M12 4l9 15.5H3z" /><path d="M12 10v4M12 17h.01" /></svg>;
    /* pigment rendering is a hibiscus — five broad petals and the tell-tale
       protruding stamen — the flower one actually offers in pūjā */
    case "flower": return pig2(p,
      <React.Fragment><circle cx="12" cy="12" r="2.4" fill={filled ? "currentColor" : "none"} /><path d="M12 9.6c0-2.6-1-4.6-2.7-4.6S6.6 7.5 8 9.7M12 9.6c0-2.6 1-4.6 2.7-4.6S17.4 7.5 16 9.7M9.6 13.4c-2.2 1.3-4.5 1.2-5.4-.2S4.7 9.5 7.2 9M14.4 13.4c2.2 1.3 4.5 1.2 5.4-.2S19.3 9.5 16.8 9M10.7 14.8c-.8 2.5-.2 4.7 1.3 4.7s2.1-2.2 1.3-4.7" fill={filled ? "color-mix(in oklab, currentColor 22%, transparent)" : "none"} /></React.Fragment>,
      <React.Fragment><g fill={filled ? "oklch(0.62 0.17 25)" : "oklch(0.72 0.13 22)"} stroke={C.roseInk} strokeWidth="1.1" strokeLinejoin="round"><ellipse cx="12" cy="8.2" rx="3.1" ry="4.6" /><ellipse cx="12" cy="8.2" rx="3.1" ry="4.6" transform="rotate(72 12 13)" /><ellipse cx="12" cy="8.2" rx="3.1" ry="4.6" transform="rotate(144 12 13)" /><ellipse cx="12" cy="8.2" rx="3.1" ry="4.6" transform="rotate(216 12 13)" /><ellipse cx="12" cy="8.2" rx="3.1" ry="4.6" transform="rotate(288 12 13)" /></g><circle cx="12" cy="13" r="1.9" fill="oklch(0.5 0.16 27)" /><path d="M12.6 12.4L18 5.6" stroke={C.gold} strokeWidth="1.4" strokeLinecap="round" /><g fill={C.glint}><circle cx="18.4" cy="5" r="1" /><circle cx="17" cy="4.4" r="0.7" /><circle cx="19.2" cy="6.4" r="0.7" /></g></React.Fragment>);
    /* the nomulu lens's own flower. Recitation already owns the hibiscus, and
       two lenses drawn with the same bloom read as the same shelf — so a nomu
       gets the banti puvvu: the packed pompom strung for a vow, deep red
       rather than the hibiscus rose. */
    case "marigold": return pig2(p,
      <React.Fragment><path d="M12 4.6c1.1 0 2 .7 2.3 1.7.8-.7 2-.8 2.8-.2s1.1 1.8.8 2.8c1 .3 1.7 1.2 1.7 2.3s-.7 2-1.7 2.3c.3 1-.1 2.2-.8 2.8s-2 .5-2.8-.2c-.3 1-1.2 1.7-2.3 1.7s-2-.7-2.3-1.7c-.8.7-2 .8-2.8.2s-1.1-1.8-.8-2.8c-1-.3-1.7-1.2-1.7-2.3s.7-2 1.7-2.3c-.3-1 .1-2.2.8-2.8s2-.5 2.8.2c.3-1 1.2-1.7 2.3-1.7z" fill={filled ? "color-mix(in oklab, currentColor 22%, transparent)" : "none"} /><circle cx="12" cy="11.2" r="3.1" /><path d="M12 18.2v3.2" /></React.Fragment>,
      <React.Fragment><path d="M9.6 18.3c-1.9.2-3.4 1.6-3.6 3.3 1.8.2 3.5-.8 4.2-2.4zM14.4 18.3c1.9.2 3.4 1.6 3.6 3.3-1.8.2-3.5-.8-4.2-2.4z" fill={C.leaf} stroke={C.leafInk} strokeWidth="1" strokeLinejoin="round" /><path d="M12 17.4v4" stroke={C.leafInk} strokeWidth="1.3" strokeLinecap="round" /><path d="M12 4.6c1.1 0 2 .7 2.3 1.7.8-.7 2-.8 2.8-.2s1.1 1.8.8 2.8c1 .3 1.7 1.2 1.7 2.3s-.7 2-1.7 2.3c.3 1-.1 2.2-.8 2.8s-2 .5-2.8-.2c-.3 1-1.2 1.7-2.3 1.7s-2-.7-2.3-1.7c-.8.7-2 .8-2.8.2s-1.1-1.8-.8-2.8c-1-.3-1.7-1.2-1.7-2.3s.7-2 1.7-2.3c-.3-1 .1-2.2.8-2.8s2-.5 2.8.2c.3-1 1.2-1.7 2.3-1.7z" fill="oklch(0.52 0.13 27)" stroke="oklch(0.41 0.11 29)" strokeWidth="1.1" strokeLinejoin="round" /><circle cx="12" cy="11.2" r="3.4" fill="oklch(0.61 0.13 40)" /><circle cx="12" cy="11.2" r="1.4" fill={C.gold} /></React.Fragment>);
    /* the nomu glyph is the vāyanam plate itself — the tied offering of
       turmeric, betel and fruit handed on at the vow's close, banana leaves
       fanned beneath it the way the kalaśa's mango leaves fan its neck */
    /* Drawn for 17px, which is the only size it is ever seen at. The first
       version composed the plate as a wide shallow ellipse low in the box with
       two ring strokes and three small offerings on it: at 17px the plate was
       two pixels tall, the rings and the offerings merged into one brown
       smudge, and the whole mark hung under the label's baseline. It is now
       three big separated shapes on the box's own centre — leaf, plate, and
       one offering large enough to read as a fruit. */
    case "vayanam": return pig2(p,
      <React.Fragment><ellipse cx="12" cy="14.6" rx="8.2" ry="3.2" /><circle cx="12" cy="9.4" r="3.3" fill={filled ? "color-mix(in oklab, currentColor 22%, transparent)" : "none"} /><path d="M4.6 12.8c-1.5-1.3-1.9-3.4-.9-4.9 1.6.7 2.7 2.4 2.7 4.2M19.4 12.8c1.5-1.3 1.9-3.4.9-4.9-1.6.7-2.7 2.4-2.7 4.2" /></React.Fragment>,
      <React.Fragment><path d="M4.6 12.9c-1.5-1.3-1.9-3.5-.9-5 1.7.8 2.8 2.5 2.8 4.3z" fill={C.leaf} stroke={C.leafInk} strokeWidth="1" strokeLinejoin="round" /><path d="M19.4 12.9c1.5-1.3 1.9-3.5.9-5-1.7.8-2.8 2.5-2.8 4.3z" fill={C.leaf} stroke={C.leafInk} strokeWidth="1" strokeLinejoin="round" /><ellipse cx="12" cy="14.8" rx="8.2" ry="3.3" fill={C.gold} stroke={C.goldInk} strokeWidth="1.2" /><circle cx="12" cy="9.6" r="3.5" fill={C.verm} stroke="oklch(0.42 0.14 32)" strokeWidth="1" /><circle cx="10.8" cy="8.4" r="1" fill={C.glint} /></React.Fragment>);
    /* añjali — palms joined, for Mokkulu (vows made to the deity) */
    case "anjali": return pig2(p,
      <g transform="translate(12 12.2) scale(1.2) translate(-12 -12.2)"><path d="M11.4 3.4c-.9.1-1.3 1-1.6 1.8L7.3 12.2c-.6 1.7-.3 2.9.1 4.2.4 1.4-.4 2.7-2.6 4.6M12.6 3.4c.9.1 1.3 1 1.6 1.8l2.5 7c.6 1.7.3 2.9-.1 4.2-.4 1.4.4 2.7 2.6 4.6" /><path d="M12 3.8v11.4c0 2.2-1.3 3.6-2.6 5.8M12 15.2c0 2.2 1.3 3.6 2.6 5.8" /><path d="M10.4 6.6 8.9 12.4M13.6 6.6l1.5 5.8" /></g>,
      <g transform="translate(12 12.2) scale(1.2) translate(-12 -12.2)"><path d="M12 3.6c-.4-.3-.8-.3-1.2-.1-.6.4-.9 1.1-1.1 1.7L7.3 12.2c-.6 1.7-.3 2.9.1 4.2.4 1.4-.4 2.7-2.6 4.6h4.4c1.2-2 2.8-3.4 2.8-5.8 0 2.4 1.6 3.8 2.8 5.8h4.4c-2.2-1.9-3-3.2-2.6-4.6.4-1.3.7-2.5.1-4.2l-2.4-7c-.2-.6-.5-1.3-1.1-1.7-.4-.2-.8-.2-1.2.1z" fill={C.goldPale} stroke={C.goldInk} strokeWidth="1.3" strokeLinejoin="round" /><path d="M12 4v11.2M10.4 6.6 8.9 12.4M13.6 6.6l1.5 5.8" fill="none" stroke={C.goldInk} strokeWidth="1.1" strokeLinecap="round" /></g>);
    /* a reed pen — the composer's lens */
    case "pen":    return <svg {...p}><path d="M19.5 4.5c-5.6.4-10 4.3-11.6 10.4L6.6 19l4.1-1.3c6.1-1.6 10-6 10.4-11.6z" /><path d="M6.6 19 12 13.6M4 21l2.6-2" /></svg>;
    case "list":   return pig2(p,
      <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />,
      <React.Fragment><path d="M8 6h12M8 12h12M8 18h12" stroke="oklch(0.45 0.03 60)" strokeWidth="2" strokeLinecap="round" /><g fill={C.gold}><circle cx="4" cy="6" r="1.6" /><circle cx="4" cy="12" r="1.6" /><circle cx="4" cy="18" r="1.6" /></g></React.Fragment>);
    case "globe":  return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z" /></svg>;
    case "chev":   return <svg {...p}><path d="M6 9l6 6 6-6" /></svg>;
    case "locate": return <svg {...p}><path d="M12 21s6.4-5.6 6.4-10.6a6.4 6.4 0 1 0-12.8 0C5.6 15.4 12 21 12 21z" /><circle cx="12" cy="10.4" r="2.4" /></svg>;
    case "copy":   return <svg {...p}><rect x="9" y="9" width="11" height="11" rx="2.2" /><path d="M5 15V5.5A1.5 1.5 0 0 1 6.5 4H15" /></svg>;
    case "clock":  return <svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3.2 1.9" /></svg>;
    /* pigment rendering is a kalaśa — the pot set up for any vratam's
       sankalpa: mango leaves fanned at the neck, a coconut crowning it,
       a red thread tied at the rim */
    case "kalasha": return pig2(p,
      <React.Fragment><path d="M8 9.5c0-1.7 1.8-3 4-3s4 1.3 4 3v1.3c1.6.8 2.7 2.4 2.7 4.3 0 3-3 5.4-6.7 5.4s-6.7-2.4-6.7-5.4c0-1.9 1.1-3.5 2.7-4.3z" /><path d="M6.5 10l-2.3-3M12 10.3V6M17.5 10l2.3-3" /></React.Fragment>,
      <React.Fragment><path d="M8 10.8c0-1.7 1.8-3 4-3s4 1.3 4 3v1c1.6.8 2.7 2.4 2.7 4.3 0 3-3 5.4-6.7 5.4s-6.7-2.4-6.7-5.4c0-1.9 1.1-3.5 2.7-4.3z" fill={C.gold} stroke={C.goldInk} strokeWidth="1.2" strokeLinejoin="round" /><path d="M5.4 14.3a8.2 8.2 0 0 0 13.2 0" fill="none" stroke={C.verm} strokeWidth="1" opacity="0.85" /><circle cx="12" cy="17.4" r="1.5" fill={C.verm} /><path d="M9.7 20.2c.6.3 1.4.5 2.3.5s1.7-.2 2.3-.5" fill="none" stroke={C.verm} strokeWidth="1" opacity="0.8" /><path d="M6.5 10.2l-2.3-3.1M17.5 10.2l2.3-3.1" fill="none" stroke={C.leafInk} strokeWidth="1.5" strokeLinecap="round" /><path d="M4.2 6.9c-2 1-2.9 3.5-2 5.1 1.9-.1 3.6-1.5 4.1-3.5zM19.8 6.9c2 1 2.9 3.5 2 5.1-1.9-.1-3.6-1.5-4.1-3.5z" fill={C.leaf} stroke={C.leafInk} strokeWidth="1" strokeLinejoin="round" /><path d="M9.3 9.3c0-1.4 1.2-2.5 2.7-2.5s2.7 1.1 2.7 2.5v1.4c-.8-.3-1.7-.5-2.7-.5s-1.9.2-2.7.5z" fill="oklch(0.6 0.1 55)" stroke="oklch(0.42 0.08 55)" strokeWidth="1" /><path d="M12 8.6v2.4" stroke={C.verm} strokeWidth="1.2" strokeLinecap="round" /><circle cx="12" cy="11.6" r="0.85" fill={C.verm} /></React.Fragment>);
    case "mic":    return <svg {...p}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" /></svg>;
    case "search": return <svg {...p}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.4-3.4" /></svg>;
    /* sliders, not a cogwheel: a toothed ring reads as mush at 24px, and a
       spoked circle is indistinguishable from the sun beside it */
    case "share":  return <svg {...p}><circle cx="18" cy="5.5" r="2.6" /><circle cx="6" cy="12" r="2.6" /><circle cx="18" cy="18.5" r="2.6" /><path d="M8.3 10.8l7.4-4M8.3 13.2l7.4 4" /></svg>;
    case "print":  return <svg {...p}><path d="M7 9V3.5h10V9" /><rect x="3.5" y="9" width="17" height="7.5" rx="2" /><path d="M7 14h10v6.5H7z" /></svg>;
    case "cog":
    case "gear":   return <svg {...p}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z" /></svg>;
    case "sliders":return <svg {...p}><path d="M4 7h6M14 7h6M4 12h10M18 12h2M4 17h4M12 17h8" /><circle cx="12" cy="7" r="2.1" /><circle cx="16" cy="12" r="2.1" /><circle cx="10" cy="17" r="2.1" /></svg>;
    case "calendar": return pig2(p,
      <React.Fragment><rect x="3.5" y="4.5" width="17" height="16" rx="2.5" /><path d="M3.5 9.5h17M8 3v3M16 3v3" /></React.Fragment>,
      <React.Fragment><rect x="3.5" y="4.5" width="17" height="16" rx="2.5" fill="oklch(0.96 0.02 85)" stroke={C.goldInk} strokeWidth="1.5" /><path d="M3.5 7a2.5 2.5 0 0 1 2.5-2.5h12A2.5 2.5 0 0 1 20.5 7v2.5h-17z" fill={C.verm} /><path d="M8 3v3M16 3v3" stroke="oklch(0.35 0.05 60)" strokeWidth="1.8" strokeLinecap="round" /><g fill={C.gold}><circle cx="8" cy="13" r="1.2" /><circle cx="12" cy="13" r="1.2" /><circle cx="16" cy="13" r="1.2" /><circle cx="8" cy="17" r="1.2" /><circle cx="12" cy="17" r="1.2" /></g></React.Fragment>);
    case "close":  return <svg {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>;
    case "plus":   return <svg {...p}><path d="M12 5v14M5 12h14" /></svg>;
    case "pin":    return <svg {...p}><path d="M9.5 3.5h5l-.8 5.5 3.3 3.5H7l3.3-3.5z" /><path d="M12 12.5V20" /></svg>;
    case "chevron-left": return <svg {...p}><path d="M15 6l-6 6 6 6" /></svg>;
    case "chevron-right": return <svg {...p}><path d="M9 6l6 6-6 6" /></svg>;
    case "pray":   return <svg {...p}><path d="M8 6v4c0 2.2.9 4 2 5.2M16 6v4c0 2.2-.9 4-2 5.2M10 16.2c1.2 1.5 2.2 2.8 2 4.8" /><path d="M9 10l6 0" /></svg>;
    default: return null;
  }
}

/* A small steady oil-lamp flame, used as the brand mark + reciter pulse */
function Flame({ size = 28, lit = true }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 28" fill="none"
      style={{ overflow: "visible" }}>
      <g className={lit ? "flame-lit" : ""} style={{ transformOrigin: "12px 11px" }}>
        <path d="M12 1.5c2.6 3.2 5.4 5.7 5.4 9.4A5.4 5.4 0 0 1 12 16.3a5.4 5.4 0 0 1-5.4-5.4C6.6 7.2 9.4 4.7 12 1.5z"
          fill="var(--accent)" />
        <path d="M12 6.2c1.3 1.9 2.6 3.2 2.6 5.2A2.6 2.6 0 0 1 12 14a2.6 2.6 0 0 1-2.6-2.6C9.4 9.4 10.7 8.1 12 6.2z"
          fill="color-mix(in oklab, var(--accent) 30%, #fff)" />
      </g>
    </svg>
  );
}

/* Set the per-deity accent hue on any wrapper. Śiva is karpūra-gaura
   (ash/white, not blue) — near-neutral chroma; others keep full chroma. */
const DEITY_CHROMA = { shiva: 0.15 };
function deityStyle(d, extra) {
  const s = { ...(extra || {}), "--deity-hue": 36 };   /* one colour for every deity (user, 30 Dec 2026) */
  return s;
}

/* deities whose seal shows a drawn emblem (an alpha silhouette, tinted to the
   accent) in place of the bīja. Files live in emblems/. */
const DEITY_EMBLEM = {
  ganesha: "emblems/ganesha-face",
  shiva: "emblems/shiva-face",
  devi: "emblems/devi-face",
  vishnu: "emblems/vishnu-face",
  subrahmanya: "emblems/subrahmanya-face",
  surya: "emblems/surya-face",
  guru: "emblems/guru-face",
  hanuman: "emblems/hanuman-face",
  nadi: "emblems/nadi-face",
};

/* deities whose seal shows the painting itself — full colour on its own
   ground, in place of the tinted plate + ratna stone */
const DEITY_COLOUR = { devi: "emblems/devi-face-colour.png", ganesha: "emblems/ganesha-face-colour.png", shiva: "emblems/shiva-face-colour.png", vishnu: "emblems/vishnu-face-colour.png", subrahmanya: "emblems/subrahmanya-face-colour.png", guru: "emblems/guru-face-colour.png", hanuman: "emblems/hanuman-face-colour.png", pitr: "emblems/pitr-face-colour.png", nadi: "emblems/nadi-face-colour.png", navagraha: "emblems/navagraha-face-colour.png" };

/* A reusable deity seal — the deity's drawn emblem, pre-tinted for day + night;
   CSS shows the right one. There is no bīja fallback: a seed syllable is
   received from a guru, not displayed to whoever opens the app. */
function Seal({ d, size = 56, fontScale = 0.42, style }) {
  const emblem = d && DEITY_EMBLEM[d.id];
  const colour = d && (DEITY_PORTRAIT[d.id] || DEITY_COLOUR[d.id]);
  if (colour) return (
    <div className="seal seal--colour" style={{ width: size, height: size, ...deityStyle(d), ...style }}>
      <img className="seal-emblem seal-emblem--colour" src={colour} alt="" draggable="false" />
    </div>
  );
  return (
    <div className="seal" style={{ width: size, height: size, fontSize: Math.round(size * fontScale), ...deityStyle(d), ...style }}>
      {emblem ? (
        <React.Fragment>
          <img className="seal-emblem seal-emblem--day" src={emblem + "-day.png"} alt="" draggable="false" />
          <img className="seal-emblem seal-emblem--night" src={emblem + "-night.png"} alt="" draggable="false" />
        </React.Fragment>
      ) : null}
    </div>
  );
}

/* Square portraits drawn for the shelf tile — the figure on its own cream
   ground with no circle, so the frame can crop it freely. Falls back to the
   round colour painting, then to the ink emblem. */
const DEITY_PORTRAIT = { ganesha: "emblems/ganesha-portrait-v4.png", guru: "emblems/guru-portrait.png", hanuman: "emblems/hanuman-portrait.png", vishnu: "emblems/vishnu-portrait.png", surya: "emblems/surya-portrait.png", shiva: "emblems/shiva-portrait-v2.png", subrahmanya: "emblems/subrahmanya-portrait-v2.png", devi: "emblems/devi-portrait.png", pitr: "emblems/pitr-face-colour.png" };
/* A niche with no painting shows its headword instead of borrowed artwork — a
   typeset plate reads as a niche awaiting its image, which is the truth, where
   another deity's emblem would read as a claim. */
function isWordPlate(d) {
  return !!(d && !DEITY_PORTRAIT[d.id] && !DEITY_COLOUR[d.id] && !DEITY_EMBLEM[d.id]);
}
function Portrait({ d, lang }) {
  const colour = d && (DEITY_PORTRAIT[d.id] || DEITY_COLOUR[d.id]);
  if (colour) return <img className={"niche-img niche-img--colour" + (DEITY_PORTRAIT[d.id] ? " niche-img--circle" : (d.id === "navagraha" || d.id === "nadi") ? " niche-img--fit" : "")} src={colour} alt="" draggable="false" />;
  if (d && !DEITY_EMBLEM[d.id]) {
    const L = STUTI_L;
    return <span className="niche-word display" style={{ fontFamily: L.font(lang) }}>{L.name(d, lang)}</span>;
  }
  return <Emblem d={d} variant="ink" className="niche-img" />;
}

/* The shelf tile, shared by the Library and the Home browse grid: the painting
   full-bleed inside a flat frame in the deity's colour, a name plate at the
   foot, tilt + parallax toward the finger and a light that sweeps the glass.
   Pointer position lands in custom properties; the CSS does the rest. */
/* a tap on a phone never moves: the light sweeps on pointerdown as well, and
   is held long enough to be seen before the page turns */
function tileDown(e) {
  const el = e.currentTarget;
  el.classList.remove("is-sweep"); void el.offsetWidth; el.classList.add("is-sweep");
  clearTimeout(el._sw); el._sw = setTimeout(() => el.classList.remove("is-sweep"), 1500);
  tileTilt(e);
}
function tileTilt(e) {
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--mx", x.toFixed(3)); el.style.setProperty("--my", y.toFixed(3));
  el.style.setProperty("--ry", (x * 14).toFixed(2) + "deg"); el.style.setProperty("--rx", (-y * 14).toFixed(2) + "deg");
  el.classList.add("is-tilt");
}
function tileRest(e) {
  const el = e.currentTarget;
  ["--mx", "--my", "--rx", "--ry"].forEach(p => el.style.removeProperty(p));
  el.classList.remove("is-tilt");
}
/* the season's glyph: Vasanta in flower, Grīṣma the sun, Varṣā the rain,
   Śarad a falling leaf, Hemanta and Śiśira a snowflake */
function rtuIcon(iast) {
  return ({ "Vasanta": "flower", "Grīṣma": "sun", "Varṣā": "rain", "Śarad": "leaf", "Hemanta": "snow", "Śiśira": "snow" })[iast] || "flower";
}
function ayanaIcon(iast) { return /^Utt/.test(iast || "") ? "ayana-up" : "ayana-down"; }
/* the weekday's own graha (user, 30 Dec 2026): Sun, Moon, Mars, Mercury,
   Jupiter, Venus, Saturn — each in its colour, turning slowly; Saturn wears his ring */
const VARA_C = ["#E0893A", "#B9C4D8", "#C2493A", "#4E9A62", "#D9A83A", "#E8E2F2", "#3F5A8C"];
/* a graha's own text carries its navagraha sticker (user, 30 Dec 2026) */
const GRAHA_KEYS = [["shukra", /shukra|sukra|śukra/], ["shani", /shani|sani|śani|saneshwar|shanaishchar/], ["guru", /brhaspati|brihaspati|bṛhaspati|guru-kavach|guru_kavach/],
  ["budha", /budha/], ["chandra", /chandra|candra|soma-kavach/], ["mangala", /angaraka|aṅgāraka|mangala|maṅgala|kuja/], ["rahu", /rahu|rāhu/], ["ketu", /ketu/]];
function grahaPic(h) {
  if (!h) return null;
  /* an Ayyappa text carries his sticker (user, 30 Dec 2026) */
  if (/^ayyappa\//.test(h.corpus || h.id || "") || h.deity === "ayyappa") return "emblems/ayyappa-sticker.png";
  /* a Rāmāyaṇa chapter, Vālmīki's or Tulasīdāsa's, carries Rāma's sticker (user, 30 Dec 2026) */
  if (/^rama\/(valmiki|sundarkand)/.test(h.corpus || h.id || "")) return "emblems/rama-sticker.png";
  /* the Bhagavad Gītā carries Kṛṣṇa's sticker (user, 30 Dec 2026) */
  if (/^bhagavadgita/.test(h.corpus || h.id || "")) return "emblems/krishna-sticker.png";
  const s = ((h.id || "") + " " + ((h.name && (h.name.roman || h.name.iast)) || h.title || "")).toLowerCase();
  if (!/kavac|stotra|stuti|ashtot|aṣṭot|nama|mantra|suprabhat|graha/.test(s) && h.deity !== "navagraha") return null;
  const k = GRAHA_KEYS.find(([, re]) => re.test(s));
  return k ? "emblems/graha-" + k[0] + ".png" : null;
}
/* the weekday's graha as its navagraha sticker (user, 30 Dec 2026) */
const VARA_PHOTO = ["surya", "chandra", "mangala", "budha", "guru", "shukra", "shani"];
function VaraGlyph({ idx = 0, size = 18 }) {
  return <img className={"vara-photo vara-" + idx} src={"emblems/graha-" + (["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn"][idx] || "sun") + ".jpg" /* each day's planet as itself (user, 30 Dec 2026) */} alt="" aria-hidden="true" width={size + 6} height={size + 6} />;
}
function VaraGlyphDrawn({ idx = 0, size = 18 }) {
  const c = VARA_C[idx] || VARA_C[0];
  return (
    <svg className={"vara-glyph vara-" + idx} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {idx === 0 && <g className="vara-rays" stroke={c} strokeWidth="1.6" strokeLinecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></g>}
      {/* a lit globe, not a seamed ball (user, 30 Dec 2026): light from the upper left, shade on the far side */}
      <defs><radialGradient id={"vg" + idx} cx="0.36" cy="0.32" r="0.75"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.38" /></radialGradient></defs>
      <circle cx="12" cy="12" r={idx === 0 ? 4.6 : 6} fill={c} stroke="rgba(60,40,20,0.3)" strokeWidth="0.6" />
      {idx !== 0 && <circle cx="12" cy="12" r="6" fill={"url(#vg" + idx + ")"} />}
      {idx === 6 && <ellipse cx="12" cy="12" rx="10.4" ry="3" fill="none" stroke="#C9A85A" strokeWidth="1.3" transform="rotate(-18 12 12)" />}
    </svg>
  );
}
/* the day's nakṣatra drawn as its own count of stars (Kṛttikā six, Hasta five,
   Citrā one…), at most seven shown, each twinkling in turn */
const NAK_STARS = [3, 3, 6, 5, 3, 1, 4, 3, 6, 5, 2, 2, 5, 1, 1, 4, 4, 3, 7, 2, 2, 3, 4, 7, 2, 2, 7];
function NakGlyph({ idx = 0, size = 18 }) {
  const n = NAK_STARS[idx] || 1;
  const pts = n === 1 ? [[12, 12]] : Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n, r = n <= 3 ? 6.5 : 8.5;
    return [12 + r * Math.cos(a), 12 + r * Math.sin(a)];
  });
  const sr = n === 1 ? 6 : n <= 3 ? 4.2 : 3.4;
  const star = (x, y, r) => `M${x} ${y - r}L${x + r * 0.3} ${y - r * 0.3}L${x + r} ${y}L${x + r * 0.3} ${y + r * 0.3}L${x} ${y + r}L${x - r * 0.3} ${y + r * 0.3}L${x - r} ${y}L${x - r * 0.3} ${y - r * 0.3}Z`;
  return (
    <svg className="nak-glyph" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ overflow: "visible" }}>
      {/* a night sky with one bright white star twinkling (user, 30 Dec 2026) */}
      <circle cx="12" cy="12" r="13" fill="#1B2340" />
      <circle cx="5" cy="7" r="0.6" fill="#fff" opacity="0.55" /><circle cx="18" cy="17" r="0.5" fill="#fff" opacity="0.45" /><circle cx="17" cy="5.5" r="0.45" fill="#fff" opacity="0.4" /><circle cx="6.5" cy="18" r="0.4" fill="#fff" opacity="0.35" />
      <path className="nak-star nak-bright" d={star(12, 12, 6)} fill="#fff" style={{ transformOrigin: "12px 12px" }} />
    </svg>
  );
}
/* the saṃvatsara's glyph is the Western year itself, the current year alone,
   a light passing across it (user, 30 Dec 2026) */
function YearGlyph({ year, month, date, lang }) {
  /* the month form shows the current Western month's short name, in the
     reader's script, the same way */
  if (month) {
    const d = new Date(date || Date.now());
    const loc = lang === "telugu" ? "te-IN" : lang === "deva" ? "hi-IN" : "en-GB";
    let m = "";
    try { m = d.toLocaleDateString(loc, { month: "long" }); } catch (e) { m = String(d.getMonth() + 1); }
    /* a calendar leaf: this month's page flips up to show the next (user, 30 Dec 2026) */
    let n = "";
    try { n = new Date(d.getFullYear(), d.getMonth() + 1, 1).toLocaleDateString(loc, { month: "long" }); } catch (e) { n = String(((d.getMonth() + 1) % 12) + 1); }
    return (
      /* the calendar icon of the bottom bar (user, 30 Dec 2026) */
      <span className="mflip mcal" aria-hidden="true"><Icon name="calendar" size={24} /></span>
    );
  }
  return (
    <span className="year-glyph" aria-hidden="true">
      <span className="year-num">{year}</span>
    </span>
  );
}
/* the yoga is the sun's and moon's longitudes added: the two circle a common
   centre, green on a good yoga, brick on one of the nine to avoid (user, 30 Dec 2026) */
const YOGA_BAD = ["Viṣkambha", "Atigaṇḍa", "Śūla", "Gaṇḍa", "Vyāghāta", "Vajra", "Vyatīpāta", "Parigha", "Vaidhṛti"];
function YogaGlyph({ name }) {
  const bad = YOGA_BAD.indexOf(name) !== -1;
  return (
    <svg className={"yoga-glyph" + (bad ? " is-bad" : "")} width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" style={{ overflow: "visible" }}>
      <circle cx="12" cy="12" r="7.5" fill="none" stroke={bad ? "#A8635A" : "#4E9A62"} strokeWidth="1" strokeDasharray="1.5 2" opacity="0.7" />
      <g className="yoga-orbit"><circle cx="12" cy="4.5" r="3" fill="#F0B429" /><circle cx="12" cy="19.5" r="2.5" fill="#C9D2E6" stroke="#8C98B8" strokeWidth="0.6" /></g>
    </svg>
  );
}
/* the karaṇa is half a tithi: a disc split down the middle, one half lit and
   turning over to the other; Viṣṭi (Bhadrā) is drawn in brick */
function KaranaGlyph({ name }) {
  const bad = name === "Viṣṭi";
  const c = bad ? "#A8635A" : "#5F9298";
  return (
    <svg className={"karana-glyph" + (bad ? " is-bad" : "")} width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="7.5" fill="none" stroke={c} strokeWidth="1.3" />
      <g className="karana-half"><path d="M12 4.5a7.5 7.5 0 0 0 0 15z" fill={c} /></g>
      <path d="M12 4v16" stroke={c} strokeWidth="1" />
    </svg>
  );
}
function DeityTile({ d, lang, i = 0, kept = false, onClick, children }) {
  const L = STUTI_L;
  return (
    <button className={"gtile gtile-niche" + (kept ? " gtile-kept" : "")} style={{ ...deityStyle(d), "--i": i, animationDelay: `${40 + i * 55}ms` }}
      onPointerDown={tileDown} onPointerMove={tileTilt} onPointerLeave={tileRest} onPointerUp={tileRest} onPointerCancel={tileRest} onClick={onClick}>
      <div className="niche-pic"><Portrait d={d} lang={lang} /></div>
      <div className="niche-sheen"></div>
      {/* a niche with no painting already carries its name as the plate itself —
         the foot label would say it a second time */}
      {isWordPlate(d) ? (children || null) : (
        <div className="gtile-name display niche-name" style={{ fontFamily: L.font(lang) }}>{L.name(d, lang)}{children}</div>
      )}
    </button>
  );
}

/* Tap-scale wrapper that respects reduced-motion automatically via CSS */
function press(e) {}

/* The bare emblem (no disc) — day + night, pre-tinted; CSS shows the right one.
   Falls back to the bīja when a deity has no drawn emblem. */
function Emblem({ d, variant, className = "", style }) {
  const e = d && DEITY_EMBLEM[d.id];
  if (!e) return null;   /* no bīja fallback — see Seal above */
  const sfx = variant === "ink" ? ["-inkday.png", "-inknight.png"] : ["-day.png", "-night.png"];
  return (
    <React.Fragment>
      <img className={"emblem-img emblem-img--day " + className} src={e + sfx[0]} alt="" draggable="false" style={style} />
      <img className={"emblem-img emblem-img--night " + className} src={e + sfx[1]} alt="" draggable="false" style={style} />
    </React.Fragment>
  );
}

/* favourites: subscribe to the store and re-render on change */
function useFavs() {
  const [, force] = React.useReducer(x => x + 1, 0);
  React.useEffect(() => STUTI_FAVS.subscribe(() => force()), []);
  return STUTI_FAVS;
}

/* a round "offer a flower" toggle — adds a hymn to the daily recitation */
function FavButton({ id, size = 24, className = "", lang, weekday }) {
  const isWeek = weekday !== undefined && weekday !== null;
  const store = isWeek ? STUTI_FAVS_WEEK : STUTI_FAVS;
  const [, force] = React.useReducer(x => x + 1, 0);
  React.useEffect(() => store.subscribe(() => force()), [isWeek, weekday]);
  const on = isWeek ? store.has(id, weekday) : store.has(id);
  /* offering a flower answers with a small scatter of petals */
  const [burst, setBurst] = React.useState(false);
  React.useEffect(() => { if (!burst) return; const t = setTimeout(() => setBurst(false), 700); return () => clearTimeout(t); }, [burst]);
  /* the label is spoken, not seen, so it still owes the reciter their own
     script — callers rarely pass lang, so fall back to the stored choice */
  let lg = lang;
  if (!lg) { try { lg = localStorage.getItem("stuti-lang") || "roman"; } catch (e) { lg = "roman"; } }
  return (
    <button
      className={"fav-btn" + (on ? " on" : "") + (className ? " " + className : "")}
      aria-pressed={on}
      aria-label={STUTI_L.t(on ? "favRemove" : "favAdd", lg)}
      onClick={(e) => { e.stopPropagation(); if (!on) setBurst(true); isWeek ? store.toggle(id, weekday) : store.toggle(id); }}
    >
      <Icon name="diya" size={size} filled={on} />
      {burst && <span className="fav-burst" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ "--a": (i * 72 - 90) + "deg", "--dl": (i * 0.035) + "s" }} />)}</span>}
    </button>
  );
}

/* A vow points at its deity, not at a hand-picked shelf of hymns.
   The list a vrata or nomu "should" recite grows every time the library
   does, and a frozen set of four is wrong the day the fifth is added —
   so the guides send the reciter to the deity's own page, which is
   already the complete and self-updating answer.

   `from` is a VIEW name, not a lens id: the router reads it for both the
   back arrow and the lit tab, so a lens id there leaves the deity page
   with no tab lit and a back arrow that drops to Home. "browse" is the
   right answer and not merely the safe one — the library hub holds its
   lens and open guide in App state, so returning to it lands the reciter
   back on the guide they were reading. */
function DeityLink({ d, go, lang }) {
  const L = STUTI_L;
  if (!d) return null;
  return (
    <button className="vr-row" style={deityStyle(d)}
      onClick={() => go("deity", { deity: d.id, from: "browse" })}>
      <Seal d={d} size={40} />
      <span className="vr-row-body">
        <span className="vr-row-name display" style={{ fontFamily: L.font(lang) }}>{L.name(d, lang)}</span>
        <span className="vr-row-rule">{L.t("deityTextsSub", lang)}</span>
      </span>
      <span className="vr-row-when"><Icon name="arrow" size={18} /></span>
    </button>
  );
}

export { grahaPic, Icon, Flame, Seal, Emblem, Portrait, DeityTile, tileDown, tileTilt, tileRest, deityStyle, useFavs, FavButton, DeityLink, DEITY_PORTRAIT, rtuIcon, ayanaIcon, VaraGlyph, NakGlyph, YearGlyph, YogaGlyph, KaranaGlyph };
