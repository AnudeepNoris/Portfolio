import { useState, useEffect, useRef } from "react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Syne:wght@400;500;600;700;800&display=swap');
`;

const styles = `
  ${FONTS}

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --black: #F5F0E8;
    --charcoal: #EFE8DC;
    --card: #FAFAF7;
    --border: #E8DFD0;
    --gold: #8B6F47;
    --gold-light: #A8926D;
    --gold-dim: rgba(139,111,71,0.08);
    --white: #1A1A1A;
    --muted: #6B6B66;
    --header: #2F5A4F;
    --font-display: 'Cormorant Garamond', serif;
    --font-body: 'Syne', sans-serif;
  }

  html { scroll-behavior: smooth; }

  body {
    background: linear-gradient(135deg, #F5F0E8 0%, #F9F5ED 100%);
    color: var(--white);
    font-family: var(--font-body);
    font-size: 15px;
    font-weight: 500;
    line-height: 1.6;
    overflow-x: hidden;
    min-height: 100vh;
  }

  ::selection { background: var(--gold); color: #FAFAF7; }

  /* NOISE OVERLAY */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.02'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 9999;
    opacity: 0.3;
  }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }

  /* NAV */
  nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24px 48px;
    transition: background 0.4s, backdrop-filter 0.4s;
    background: linear-gradient(135deg, var(--header) 0%, #3D6B60 100%);
  }
  nav.scrolled {
    background: linear-gradient(135deg, var(--header) 0%, #3D6B60 100%);
    backdrop-filter: blur(10px);
    border-bottom: none;
    box-shadow: 0 4px 20px rgba(47,90,79,0.15);
  }
  .nav-logo {
    font-family: var(--font-display);
    font-size: 28px;
    font-weight: 700;
    color: #FAFAF7;
    letter-spacing: 0.02em;
    text-decoration: none;
    text-transform: uppercase;
  }
  .nav-logo span { color: #FFC857; font-style: italic; }
  .nav-links {
    display: flex;
    gap: 36px;
    list-style: none;
  }
  .nav-links a {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(250,250,247,0.85);
    text-decoration: none;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: #FFC857; }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 0 48px 80px;
    position: relative;
    overflow: hidden;
    background: 
      url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238B6F47' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'%3E%3C/g%3E%3C/g%3E%3C/svg%3E"),
      linear-gradient(135deg, #F5F0E8 0%, #F9F5ED 100%);
  }

  .hero-bg {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 50% at 70% 40%, rgba(139,111,71,0.08) 0%, transparent 70%),
      radial-gradient(ellipse 40% 60% at 20% 80%, rgba(139,111,71,0.05) 0%, transparent 60%);
  }

  .hero-line {
    position: absolute;
    top: 0; right: 160px;
    width: 1px;
    height: 100%;
    background: linear-gradient(to bottom, transparent, var(--border) 20%, var(--border) 80%, transparent);
    opacity: 0.4;
  }

  .hero-index {
    position: absolute;
    top: 50%;
    right: 48px;
    transform: translateY(-50%);
    font-size: 11px;
    letter-spacing: 0.15em;
    color: var(--muted);
    writing-mode: vertical-rl;
    text-transform: uppercase;
  }

  .hero-tag {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 24px;
    opacity: 0;
    animation: fadeUp 0.8s ease 0.2s forwards;
  }
  .hero-tag::before {
    content: '';
    width: 24px; height: 1px;
    background: var(--gold);
  }

  .hero-title {
    font-family: var(--font-display);
    font-size: clamp(64px, 9vw, 130px);
    font-weight: 700;
    line-height: 0.92;
    letter-spacing: -0.01em;
    color: var(--white);
    margin-bottom: 32px;
    position: relative;
    z-index: 1;
  }
  .hero-title .line { overflow: hidden; display: block; }
  .hero-title .word {
    display: inline-block;
    opacity: 0;
    transform: translateY(100%);
    animation: slideUp 0.9s cubic-bezier(0.16,1,0.3,1) forwards;
  }
  .hero-title .word:nth-child(1) { animation-delay: 0.3s; }
  .hero-title .word:nth-child(2) { animation-delay: 0.45s; }
  .hero-italic { font-style: italic; color: var(--gold); }

  .hero-sub {
    max-width: 480px;
    font-size: 15px;
    color: var(--muted);
    line-height: 1.7;
    opacity: 0;
    animation: fadeUp 0.8s ease 0.7s forwards;
    margin-bottom: 48px;
  }

  .hero-actions {
    display: flex;
    align-items: center;
    gap: 24px;
    opacity: 0;
    animation: fadeUp 0.8s ease 0.9s forwards;
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
    color: var(--black);
    font-family: var(--font-body);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 16px 32px;
    text-decoration: none;
    transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
    clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
    box-shadow: 0 10px 30px rgba(198,150,58,0.15);
  }
  .btn-primary:hover {
    background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 100%);
    transform: translateY(-4px);
    box-shadow: 0 25px 50px rgba(198,150,58,0.35);
  }

  .btn-ghost {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: color 0.2s;
  }
  .btn-ghost:hover { color: var(--white); }
  .btn-ghost::after {
    content: '→';
    transition: transform 0.2s;
  }
  .btn-ghost:hover::after { transform: translateX(4px); }

  .hero-stats {
    position: absolute;
    bottom: 80px;
    right: 200px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    opacity: 0;
    animation: fadeUp 0.8s ease 1s forwards;
  }
  .stat { text-align: right; }
  .stat-num {
    font-family: var(--font-display);
    font-size: 36px;
    font-weight: 600;
    color: var(--white);
    line-height: 1;
  }
  .stat-label {
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* MARQUEE */
  .marquee-section {
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    padding: 16px 0;
    overflow: hidden;
    background: linear-gradient(90deg, #FAFAF7 0%, #F9F5ED 50%, #FAFAF7 100%);
  }
  .marquee-track {
    display: flex;
    gap: 0;
    animation: marquee 20s linear infinite;
    white-space: nowrap;
  }
  .marquee-item {
    display: flex;
    align-items: center;
    gap: 24px;
    padding: 0 32px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
    flex-shrink: 0;
  }
  .marquee-dot {
    width: 4px; height: 4px;
    border-radius: 50%;
    background: var(--gold);
    flex-shrink: 0;
  }

  /* SECTIONS */
  section { 
    padding: 120px 48px; 
    position: relative;
    background-size: 60px 60px;
  }
  section::before {
    content: '';
    position: absolute;
    inset: 0;
    background: 
      url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='40' cy='40' r='40' fill='none' stroke='%238B6F47' stroke-width='0.5' opacity='0.05'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 0;
  }

  .section-label {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 48px;
    position: relative;
    z-index: 1;
  }
  .section-label::before {
    content: '';
    width: 32px; height: 1px;
    background: var(--gold);
  }

  .section-title {
    font-family: var(--font-display);
    font-size: clamp(42px, 5vw, 72px);
    font-weight: 700;
    line-height: 1.05;
    color: var(--white);
    margin-bottom: 24px;
    position: relative;
    z-index: 1;
  }
  .section-title em { font-style: italic; color: var(--header); }

  /* SERVICES */
  .services-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--border);
    border: 1px solid var(--border);
    margin-top: 64px;
    position: relative;
    z-index: 1;
  }
  .service-card {
    background: linear-gradient(135deg, #FAFAF7 0%, #F9F5ED 100%),
      url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='50' y='50' font-size='80' fill='%238B6F47' opacity='0.02' text-anchor='middle' dominant-baseline='middle'%3E%3C%3E%3C/text%3E%3C/svg%3E");
    background-size: auto, 200px 200px;
    padding: 48px 40px;
    position: relative;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
    cursor: default;
    border-radius: 8px;
    border: 1px solid rgba(139,111,71,0.1);
    box-shadow: 0 4px 16px rgba(139,111,71,0.06);
  }
  .service-card::before {
    content: '';
    position: absolute;
    top: 0; right: 0;
    width: 200px; height: 200px;
    background: radial-gradient(circle, rgba(139,111,71,0.02) 0%, transparent 70%);
    border-radius: 50%;
  }
  .service-card::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 100%; height: 3px;
    background: linear-gradient(90deg, var(--gold) 0%, var(--gold-light) 100%);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
  }
  .service-card:hover { 
    background: linear-gradient(135deg, #F9F5ED 0%, #F3EAE0 100%),
      url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='50' y='50' font-size='80' fill='%238B6F47' opacity='0.04' text-anchor='middle' dominant-baseline='middle'%3E%3C%3E%3C/text%3E%3C/svg%3E");
    background-size: auto, 200px 200px;
    transform: translateY(-8px);
    box-shadow: 0 16px 40px rgba(139,111,71,0.12);
    border-color: rgba(139,111,71,0.2);
  }
  .service-card:hover::after { transform: scaleX(1); }
  .service-num {
    font-family: var(--font-display);
    font-size: 56px;
    font-weight: 300;
    color: var(--border);
    line-height: 1;
    margin-bottom: 24px;
    transition: color 0.3s;
  }
  .service-card:hover .service-num { color: var(--gold-dim); }
  .service-name {
    font-family: var(--font-display);
    font-size: 26px;
    font-weight: 700;
    color: var(--white);
    margin-bottom: 16px;
    line-height: 1.2;
  }
  .service-desc {
    font-size: 13px;
    font-weight: 500;
    color: var(--muted);
    line-height: 1.7;
    margin-bottom: 24px;
  }
  .service-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .tag {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--gold);
    border: 1px solid rgba(198,150,58,0.3);
    padding: 4px 10px;
  }

  /* WORK */
  .work-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    margin-top: 64px;
    position: relative;
    z-index: 1;
  }
  .work-card {
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, #FAFAF7 0%, #F9F5ED 100%),
      url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h120v120H0z' fill='%238B6F47' opacity='0.01'/%3E%3Cline x1='0' y1='0' x2='120' y2='120' stroke='%238B6F47' stroke-width='0.5' opacity='0.05'/%3E%3Cline x1='120' y1='0' x2='0' y2='120' stroke='%238B6F47' stroke-width='0.5' opacity='0.05'/%3E%3C/svg%3E");
    background-size: auto, 240px 240px;
    border: 1px solid rgba(139,111,71,0.12);
    transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
    cursor: pointer;
    border-radius: 8px;
    box-shadow: 0 6px 20px rgba(139,111,71,0.08);
  }
  .work-card:first-child {
    grid-row: span 2;
  }
  .work-card:hover { 
    border-color: var(--gold);
    box-shadow: 0 20px 50px rgba(139,111,71,0.15);
    transform: translateY(-6px);
  }
  .work-visual {
    width: 100%;
    aspect-ratio: 16/9;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-display);
    font-size: 18px;
    font-style: italic;
    color: var(--muted);
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, rgba(139,111,71,0.05), rgba(139,111,71,0.02));
  }
  .work-card:first-child .work-visual { aspect-ratio: 4/5; }
  .work-visual-bg {
    position: absolute;
    inset: 0;
    opacity: 0.2;
    background-size: cover;
    background-position: center;
    transition: transform 0.6s cubic-bezier(0.16,1,0.3,1);
  }
  .work-card:hover .work-visual-bg { transform: scale(1.05); }
  .work-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(8,8,8,0.8) 0%, transparent 50%);
  }
  .work-info {
    padding: 24px;
    position: relative;
  }
  .work-category {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 8px;
  }
  .work-title {
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 700;
    color: var(--white);
    margin-bottom: 8px;
  }
  .work-desc {
    font-size: 12px;
    font-weight: 500;
    color: var(--muted);
  }
  .work-badge {
    position: absolute;
    top: 24px; right: 24px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    background: var(--gold);
    color: var(--black);
    padding: 4px 10px;
  }

  /* ABOUT */
  .about-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: start;
    margin-top: 64px;
    position: relative;
    z-index: 1;
  }
  .about-text {
    font-family: var(--font-display);
    font-size: 22px;
    font-weight: 700;
    line-height: 1.6;
    color: var(--white);
    margin-bottom: 32px;
  }
  .about-text em { font-style: italic; color: var(--header); }
  .about-body {
    font-size: 14px;
    font-weight: 500;
    color: var(--muted);
    line-height: 1.8;
    margin-bottom: 40px;
  }
  .about-right { padding-top: 8px; }
  .skill-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 0;
    border-bottom: 1px solid var(--border);
  }
  .skill-row:first-child { border-top: 1px solid var(--border); }
  .skill-name {
    font-size: 13px;
    font-weight: 600;
    color: var(--white);
    letter-spacing: 0.05em;
  }
  .skill-bar {
    width: 140px;
    height: 2px;
    background: var(--border);
    position: relative;
    overflow: hidden;
  }
  .skill-fill {
    position: absolute;
    top: 0; left: 0;
    height: 100%;
    background: var(--gold);
    transform-origin: left;
    transform: scaleX(0);
    transition: transform 1.2s cubic-bezier(0.16,1,0.3,1);
  }
  .skill-fill.animate { transform: scaleX(1); }

  /* PRICING */
  .pricing-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
    margin-top: 64px;
    position: relative;
    z-index: 1;
  }
  .price-card {
    background: linear-gradient(135deg, #FAFAF7 0%, #F9F5ED 100%),
      url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='50' cy='50' r='30' fill='%238B6F47' opacity='0.02'/%3E%3C/svg%3E");
    background-size: auto, 300px 300px;
    border: 1px solid rgba(139,111,71,0.1);
    padding: 40px 32px;
    position: relative;
    transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
    border-radius: 8px;
    box-shadow: 0 4px 16px rgba(139,111,71,0.06);
  }
  .price-card.featured {
    border: 2px solid var(--gold);
    background: linear-gradient(135deg, #F3EAE0 0%, #FAFAF7 100%),
      url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='50' cy='50' r='30' fill='%238B6F47' opacity='0.04'/%3E%3C/svg%3E");
    background-size: auto, 300px 300px;
    box-shadow: 0 12px 32px rgba(139,111,71,0.15);
  }
  .price-card:hover {
    border-color: var(--gold);
    transform: translateY(-8px);
    box-shadow: 0 16px 40px rgba(139,111,71,0.12);
  }
  .price-card.featured:hover {
    box-shadow: 0 20px 50px rgba(139,111,71,0.2);
  }
  .featured-badge {
    position: absolute;
    top: -1px; left: 50%;
    transform: translateX(-50%);
    background: var(--gold);
    color: var(--black);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 4px 16px;
    white-space: nowrap;
  }
  .price-tier {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 16px;
  }
  .price-amount {
    font-family: var(--font-display);
    font-size: 52px;
    font-weight: 300;
    color: var(--white);
    line-height: 1;
    margin-bottom: 8px;
  }
  .price-amount span {
    font-size: 20px;
    color: var(--muted);
  }
  .price-desc {
    font-size: 13px;
    color: var(--muted);
    margin-bottom: 32px;
    padding-bottom: 32px;
    border-bottom: 1px solid var(--border);
  }
  .price-features {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 40px;
  }
  .price-features li {
    font-size: 13px;
    color: var(--muted);
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .price-features li::before {
    content: '✦';
    color: var(--gold);
    font-size: 8px;
    flex-shrink: 0;
  }

  /* CONTACT */
  .contact-section {
    background: linear-gradient(135deg, #EFE8DC 0%, #F9F5ED 100%),
      url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%238B6F47' opacity='0.02'%3E%3Ccircle cx='50' cy='50' r='20'/%3E%3C/g%3E%3C/svg%3E");
    background-size: auto, 400px 400px;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }
  .contact-inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
    position: relative;
    z-index: 1;
  }
  .contact-big {
    font-family: var(--font-display);
    font-size: clamp(48px, 6vw, 88px);
    font-weight: 700;
    line-height: 1;
    color: var(--white);
    margin-bottom: 32px;
  }
  .contact-big em { color: var(--header); font-style: italic; }
  .contact-links {
    display: flex;
    flex-direction: column;
    gap: 0;
  }
  .contact-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24px 0;
    border-bottom: 1px solid rgba(34,34,34,0.5);
    text-decoration: none;
    transition: all 0.3s cubic-bezier(0.16,1,0.3,1);
    group: true;
    position: relative;
    z-index: 1;
  }
  .contact-link:first-child { border-top: 1px solid rgba(34,34,34,0.5); }
  .contact-link:hover { 
    transform: translateX(8px);
    background: linear-gradient(90deg, rgba(139,111,71,0.02) 0%, transparent 100%);
    padding-left: 12px;
  }
  .contact-link:hover .cl-label { color: var(--gold); font-weight: 700; }
  .contact-link:hover .cl-arrow { transform: translate(12px, -4px); }
  .cl-label {
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--white);
    transition: color 0.2s;
  }
  .cl-value {
    font-size: 13px;
    color: var(--muted);
  }
  .cl-arrow {
    color: var(--gold);
    font-size: 18px;
    transition: transform 0.2s;
  }

  footer {
    padding: 32px 48px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid var(--border);
    background: linear-gradient(90deg, #F5F0E8 0%, #F9F5ED 100%);
  }
  .footer-copy {
    font-size: 12px;
    color: var(--muted);
  }
  .footer-copy span { color: var(--gold); font-weight: 600; }
  .footer-back {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: all 0.3s cubic-bezier(0.16,1,0.3,1);
  }
  .footer-back:hover { color: var(--gold); transform: translateY(-2px); }

  /* ANIMATIONS */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(100%); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes marquee {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  .fade-in {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.16,1,0.3,1);
  }
  .fade-in.visible {
    opacity: 1;
    transform: translateY(0);
  }

  @media (max-width: 900px) {
    nav { padding: 20px 24px; background: rgba(245,240,232,0.98); }
    .nav-links { display: none; }
    .hero { padding: 0 24px 60px; }
    .hero-stats { display: none; }
    .hero-line { display: none; }
    section { padding: 80px 24px; }
    .services-grid { grid-template-columns: 1fr; }
    .work-grid { grid-template-columns: 1fr; }
    .work-card:first-child { grid-row: span 1; }
    .about-layout { grid-template-columns: 1fr; gap: 48px; }
    .pricing-grid { grid-template-columns: 1fr; }
    .contact-inner { grid-template-columns: 1fr; gap: 40px; }
    footer { flex-direction: column; gap: 12px; text-align: center; }
  }
`;

const services = [
  {
    num: "01",
    name: "Restaurant & Café Websites",
    desc: "Full online presence for food businesses — menu, gallery, reservations, WhatsApp integration. Built to convert hungry visitors into customers.",
    tags: ["Menu", "Gallery", "Location", "WhatsApp"]
  },
  {
    num: "02",
    name: "Retail & Shop Pages",
    desc: "Product showcases, store timings, and contact pages for local shops. Clean, fast, and mobile-first — because your customers use phones.",
    tags: ["Products", "Hours", "Maps", "Mobile"]
  },
  {
    num: "03",
    name: "Clinics & Services",
    desc: "Professional websites for doctors, consultants, and service businesses. Build trust before a customer ever walks through your door.",
    tags: ["Appointments", "Services", "About", "Reviews"]
  }
];

const works = [
  {
    title: "Terrace Grill Hyderabad",
    category: "Restaurant Website",
    desc: "Menu, gallery, and catering inquiry — driving footfall from Google.",
    badge: "Demo",
    gradient: "linear-gradient(135deg, #1a0a00 0%, #3d1f00 100%)"
  },
  {
    title: "Indian Bazaar",
    category: "Retail Shop",
    desc: "Product catalogue and store info for ECIL's go-to home store.",
    badge: "Concept",
    gradient: "linear-gradient(135deg, #001a0a 0%, #003d1f 100%)"
  },
  {
    title: "Local Clinic Portal",
    category: "Healthcare",
    desc: "Appointment booking and doctor profile for a neighbourhood clinic.",
    badge: "Demo",
    gradient: "linear-gradient(135deg, #00001a 0%, #00003d 100%)"
  }
];

const skills = [
  { name: "React + Vite", level: 0.9 },
  { name: "Spring Boot API", level: 0.85 },
  { name: "PostgreSQL", level: 0.8 },
  { name: "Tailwind CSS", level: 0.88 },
  { name: "Deployment (Vercel)", level: 0.92 },
];

const pricing = [
  {
    tier: "Starter",
    amount: "₹8,000",
    desc: "Perfect for shops and small businesses getting online.",
    features: ["Single page website", "Mobile responsive", "Google Maps embed", "WhatsApp button", "1 month support"]
  },
  {
    tier: "Business",
    amount: "₹14,000",
    desc: "The complete package for restaurants and service businesses.",
    features: ["Up to 5 pages", "Menu / product showcase", "Gallery with photos", "Contact & inquiry form", "3 months support", "SEO basics"],
    featured: true
  },
  {
    tier: "Premium",
    amount: "₹22,000",
    desc: "Full custom solution with admin panel and ongoing care.",
    features: ["Custom design", "Admin dashboard", "Blog or updates section", "Performance optimized", "6 months support", "Hosting setup"]
  }
];

const marqueeItems = [
  "Restaurant Websites", "Retail Shops", "Clinics", "React Development",
  "Spring Boot APIs", "PostgreSQL", "Vercel Hosting", "Mobile First",
  "Hyderabad Based", "Fast Delivery", "Custom Design", "2-Week Turnaround"
];

// WebKitchen Logo Component
const WebKitchenLogo = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Fork */}
    <path d="M8 6V20C8 21.1046 8.89543 22 10 22H11" stroke="#FFC857" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 6H6C5.44772 6 5 6.44772 5 7C5 7.55228 5.44772 8 6 8" stroke="#FFC857" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 6V20C14 21.1046 14.8954 22 16 22H17" stroke="#FFC857" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 6H12C11.4477 6 11 6.44772 11 7C11 7.55228 11.4477 8 12 8" stroke="#FFC857" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Spoon */}
    <path d="M22 20C22 21.6569 20.6569 23 19 23C17.3431 23 16 21.6569 16 20V8" stroke="#FFC857" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 6H25C25.5523 6 26 6.44772 26 7C26 7.55228 25.5523 8 25 8H21" stroke="#FFC857" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Web Element - </> */}
    <text x="10" y="28" fontSize="10" fontWeight="bold" fill="#2F5A4F" fontFamily="monospace">&lt;/&gt;</text>
  </svg>
);

const marqueeItemsp = [
  "Restaurant Websites", "Retail Shops", "Clinics", "React Development",
  "Spring Boot APIs", "PostgreSQL", "Vercel Hosting", "Mobile First",
  "Hyderabad Based", "Fast Delivery", "Custom Design", "2-Week Turnaround"
];

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const skillsRef = useRef(null);
  const [skillsVisible, setSkillsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          if (e.target === skillsRef.current) setSkillsVisible(true);
        }
      }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));
    if (skillsRef.current) observer.observe(skillsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      <nav className={scrolled ? "scrolled" : ""}>
        <a href="#" className="nav-logo" style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
          <WebKitchenLogo />
          Web<span>Kitchen</span>
        </a>
        <ul className="nav-links">
          {["Services", "Work", "About", "Pricing", "Contact"].map(l => (
            <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
          ))}
        </ul>
        <a href="https://wa.me/919052250093" className="btn-primary" style={{fontSize:'11px',padding:'12px 24px'}}>
          WhatsApp ↗
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-bg" />
        <div className="hero-line" />
        <div className="hero-index">Hyderabad, India · Full Stack Developer · Est. 2024</div>

        <div className="hero-tag">⚡ Available for projects - Book Now</div>

        <h1 className="hero-title">
          <span className="line">
            <span className="word">Stop Losing Customers to</span>
          </span>
          <span className="line">
            <span className="word hero-italic">Businesses With Websites</span>
          </span>
        </h1>

        <p className="hero-sub">
          I build fast, beautiful, conversion-focused websites for local restaurants, shops, and service businesses in Hyderabad. No cookie-cutter templates. Custom design, delivered in 2 weeks, built to bring you customers.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="btn-primary">Start a Project ↗</a>
          <a href="#work" className="btn-ghost">See my work</a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <div className="stat-num">4+</div>
            <div className="stat-label">Years Building</div>
          </div>
          <div className="stat">
            <div className="stat-num">2wk</div>
            <div className="stat-label">Avg Delivery</div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-section">
        <div className="marquee-track">
          {[...marqueeItemsp, ...marqueeItemsp].map((item, i) => (
            <div className="marquee-item" key={i}>
              <div className="marquee-dot" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section id="services">
        <div className="section-label fade-in">Why WebKitchen</div>
        <h2 className="section-title fade-in">
          Websites <em>built</em><br />for local business
        </h2>
        <div className="services-grid fade-in">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-num">{s.num}</div>
              <div className="service-name">{s.name}</div>
              <div className="service-desc">{s.desc}</div>
              <div className="service-tags">
                {s.tags.map(t => <span className="tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WORK */}
      <section id="work" style={{background: 'linear-gradient(135deg, #EFE8DC 0%, #F9F5ED 100%)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)'}}>
        <div className="section-label fade-in">Portfolio</div>
        <h2 className="section-title fade-in">
          Recent <em>work</em>
        </h2>
        <div className="work-grid fade-in">
          {works.map((w, i) => (
            <div className="work-card" key={i}>
              <div className="work-visual">
                <div className="work-visual-bg" style={{background: w.gradient, opacity: 1}} />
                <div className="work-overlay" />
              </div>
              <div className="work-info">
                <div className="work-category">{w.category}</div>
                <div className="work-title">{w.title}</div>
                <div className="work-desc">{w.desc}</div>
                <div className="work-badge">{w.badge}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="section-label fade-in">About Me</div>
        <div className="about-layout">
          <div>
            <p className="about-text fade-in">
              I'm Anudeep — a full-stack developer from <em>Hyderabad</em> with 4 years building large-scale software.
            </p>
            <p className="about-body fade-in">
              I work on enterprise-grade applications at a government IT role — the kind of software that handles thousands of records daily and can't afford to break. That discipline is what I bring to every website I build.
              <br /><br />
              When I build your business website, you get the same attention to detail — fast, reliable, mobile-first, and built to last. No cookie-cutter templates. No disappearing after delivery.
            </p>
            <a href="#contact" className="btn-primary fade-in" style={{display:'inline-flex'}}>
              Let's Talk ↗
            </a>
          </div>
          <div className="about-right" ref={skillsRef}>
            {skills.map((s, i) => (
              <div className="skill-row" key={i}>
                <span className="skill-name">{s.name}</span>
                <div className="skill-bar">
                  <div
                    className={`skill-fill ${skillsVisible ? 'animate' : ''}`}
                    style={{
                      width: `${s.level * 100}%`,
                      transitionDelay: `${i * 0.1}s`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{background:'linear-gradient(135deg, #EFE8DC 0%, #F9F5ED 100%)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)'}}>
        <div className="section-label fade-in">Investment</div>
        <h2 className="section-title fade-in">
          Simple, honest <em>pricing</em>
        </h2>
        <div className="pricing-grid fade-in">
          {pricing.map((p, i) => (
            <div className={`price-card ${p.featured ? 'featured' : ''}`} key={i}>
              {p.featured && <div className="featured-badge">Most Popular</div>}
              <div className="price-tier">{p.tier}</div>
              <div className="price-amount">{p.amount}</div>
              <div className="price-desc">{p.desc}</div>
              <ul className="price-features">
                {p.features.map((f, j) => <li key={j}>{f}</li>)}
              </ul>
              <a href="#contact" className="btn-primary" style={{display:'inline-flex', fontSize:'11px'}}>
                Get Started ↗
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <div className="contact-inner">
          <div>
            <div className="section-label fade-in">Contact</div>
            <h2 className="contact-big fade-in">
              Let's build<br />something <em>great.</em>
            </h2>
            <p className="fade-in" style={{fontSize:'14px', color:'var(--muted)', lineHeight:1.8}}>
              Based in Hyderabad. I take on 2–3 projects per month.
              WhatsApp is fastest — I usually reply within a few hours.
            </p>
          </div>
          <div className="contact-links fade-in">
            <a className="contact-link" href="https://wa.me/919052250093">
              <div>
                <div className="cl-label">WhatsApp</div>
                <div className="cl-value">+91 9052 250 093</div>
              </div>
              <div className="cl-arrow">↗</div>
            </a>
            <a className="contact-link" href="mailto:norisanudeep2010@gmail.com">
              <div>
                <div className="cl-label">Email</div>
                <div className="cl-value">norisanudeep2010@gmail.com</div>
              </div>
              <div className="cl-arrow">↗</div>
            </a>
            <a className="contact-link" href="#">
              <div>
                <div className="cl-label">Location</div>
                <div className="cl-value">Secunderabad, Hyderabad</div>
              </div>
              <div className="cl-arrow">↗</div>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-copy">
          © 2026 <span>WebKitchen</span> · Cooking up beautiful websites
        </div>
        <a href="#home" className="footer-back">↑ Back to top</a>
      </footer>
    </>
  );
}
