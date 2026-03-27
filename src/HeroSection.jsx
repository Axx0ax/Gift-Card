import { useState, useEffect, useRef, useCallback } from "react";

/* ─── GLOBAL STYLES ─────────────────────────────────────────────────────────── */
const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400;1,600&family=Jost:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --ink:    #0F0D0A;
      --ink2:   #1C1916;
      --ink3:   #2A2520;
      --sand:   #F5EFE6;
      --sand2:  #EDE4D6;
      --sand3:  #D9CEBF;
      --gold:   #B8963E;
      --gold2:  #D4AE5C;
      --gold3:  #8A6D28;
      --blush:  #C97B63;
      --muted:  #7A6E64;
      --white:  #FDFAF6;
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'Jost', sans-serif;
      background: var(--white);
      color: var(--ink);
      overflow-x: hidden;
      cursor: none;
    }

    .cur {
      width: 8px; height: 8px;
      background: var(--ink);
      border-radius: 50%;
      position: fixed; pointer-events: none; z-index: 99999;
      transform: translate(-50%,-50%);
      transition: width .2s, height .2s, background .2s;
    }
    .cur-ring {
      width: 32px; height: 32px;
      border: 1px solid rgba(15,13,10,.3);
      border-radius: 50%;
      position: fixed; pointer-events: none; z-index: 99998;
      transform: translate(-50%,-50%);
      transition: left .1s ease-out, top .1s ease-out, width .25s, height .25s, border-color .25s;
    }
    .cur-ring.big { width: 52px; height: 52px; border-color: var(--gold); }

    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: var(--sand2); }
    ::-webkit-scrollbar-thumb { background: var(--gold); }

    /* Loading */
    .loading {
      position: fixed; inset: 0; background: var(--ink);
      z-index: 10000; display: flex; align-items: center; justify-content: center; flex-direction: column;
      transition: opacity .9s ease, transform .9s ease;
    }
    .loading.out { opacity: 0; transform: scale(1.04); pointer-events: none; }
    .l-wordmark {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.4rem, 5vw, 4rem); font-weight: 300;
      color: var(--sand); letter-spacing: .35em; text-transform: uppercase;
    }
    .l-wordmark span { color: var(--gold2); font-style: italic; }
    .l-line-wrap { width: 220px; height: 1px; background: rgba(245,239,230,.1); margin: 2.5rem auto 0; overflow: hidden; }
    .l-line { height: 100%; background: var(--gold2); transition: width .1s linear; }
    .l-pct { margin-top: 1.2rem; font-size: .7rem; letter-spacing: .3em; color: var(--gold); }

    /* Nav */
    header {
      position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
      padding: 0 5rem;
      display: flex; align-items: center; justify-content: space-between;
      height: 72px;
      background: rgba(253,250,246,0.94);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid transparent;
      transition: border-color .4s, box-shadow .4s;
    }
    header.scrolled { border-color: var(--sand3); box-shadow: 0 2px 32px rgba(15,13,10,.06); }

    .logo {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.55rem; font-weight: 700;
      color: var(--ink); letter-spacing: .08em; cursor: pointer;
    }
    .logo em { font-style: italic; color: var(--gold); font-weight: 400; }

    .nav-links { display: flex; gap: 0; list-style: none; }
    .nav-links a {
      display: block; padding: 0 1.2rem; height: 72px; line-height: 72px;
      font-size: .76rem; letter-spacing: .12em; text-transform: uppercase;
      color: var(--muted); text-decoration: none; font-weight: 500;
      position: relative; transition: color .3s; cursor: pointer;
    }
    .nav-links a::after {
      content: ''; position: absolute; bottom: 0; left: 1.2rem; right: 1.2rem;
      height: 2px; background: var(--gold);
      transform: scaleX(0); transform-origin: left; transition: transform .35s;
    }
    .nav-links a:hover, .nav-links a.active { color: var(--ink); }
    .nav-links a:hover::after, .nav-links a.active::after { transform: scaleX(1); }

    .nav-right { display: flex; align-items: center; gap: 1.2rem; }
    .nav-icon-btn {
      background: none; border: none; cursor: pointer;
      color: var(--ink); position: relative;
      width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
      transition: color .3s;
    }
    .nav-icon-btn:hover { color: var(--gold); }
    .nav-badge {
      position: absolute; top: 0; right: 0;
      width: 17px; height: 17px; background: var(--gold);
      border-radius: 50%; font-size: .6rem; font-weight: 600;
      color: var(--ink); display: flex; align-items: center; justify-content: center;
    }
    .nav-cta {
      background: var(--ink); color: var(--sand);
      border: none; padding: .6rem 1.5rem; font-size: .74rem;
      letter-spacing: .12em; text-transform: uppercase; font-weight: 500;
      cursor: pointer; transition: background .3s;
      font-family: 'Jost', sans-serif;
    }
    .nav-cta:hover { background: var(--gold3); }
    .hamburger { display: none; }

    /* Hero */
    #home {
      height: 100vh; min-height: 680px;
      display: grid; grid-template-columns: 55% 45%;
      overflow: hidden;
    }
    .hero-left {
      position: relative; overflow: hidden;
      display: flex; flex-direction: column; justify-content: flex-end;
      padding: 7rem 5rem 5.5rem;
    }
    .hero-left img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 9s ease; }
    .hero-left:hover img { transform: scale(1.03); }
    .hero-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(15,13,10,.78) 0%, rgba(15,13,10,.08) 60%); }
    .hero-left-content { position: relative; z-index: 2; }
    .hero-eyebrow { font-size: .68rem; letter-spacing: .35em; text-transform: uppercase; color: var(--gold2); font-weight: 500; margin-bottom: 1.2rem; display: flex; align-items: center; gap: .75rem; }
    .hero-eyebrow::before { content: ''; width: 28px; height: 1px; background: var(--gold2); }
    .hero-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(2.8rem, 4.5vw, 5rem); font-weight: 300; line-height: 1.08; color: var(--white); margin-bottom: 1.8rem; }
    .hero-title em { font-style: italic; color: var(--gold2); }
    .hero-body { color: rgba(245,239,230,.68); font-size: .92rem; line-height: 1.8; margin-bottom: 2.5rem; max-width: 380px; }

    .hero-right { display: grid; grid-template-rows: 1fr 1fr; overflow: hidden; }
    .hero-right-panel { position: relative; overflow: hidden; }
    .hero-right-panel img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 7s ease; }
    .hero-right-panel:hover img { transform: scale(1.05); }
    .hero-panel-label {
      position: absolute; bottom: 0; left: 0; right: 0;
      background: linear-gradient(to top, rgba(15,13,10,.6), transparent);
      padding: 2rem; font-family: 'Cormorant Garamond', serif;
      font-size: 1.1rem; font-style: italic; color: var(--sand); font-weight: 400;
    }

    /* Buttons */
    .btn-gold { display: inline-block; background: var(--gold); color: var(--ink); border: none; padding: .9rem 2.2rem; font-size: .74rem; letter-spacing: .15em; text-transform: uppercase; font-weight: 600; cursor: pointer; transition: background .3s, transform .2s, box-shadow .3s; font-family: 'Jost', sans-serif; }
    .btn-gold:hover { background: var(--gold2); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(184,150,62,.35); }
    .btn-outline { display: inline-block; background: transparent; color: var(--ink); border: 1px solid var(--sand3); padding: .9rem 2.2rem; font-size: .74rem; letter-spacing: .15em; text-transform: uppercase; font-weight: 500; cursor: pointer; transition: all .3s; font-family: 'Jost', sans-serif; }
    .btn-outline:hover { border-color: var(--gold); color: var(--gold); }
    .btn-outline-light { display: inline-block; background: transparent; color: var(--sand); border: 1px solid rgba(245,239,230,.35); padding: .9rem 2.2rem; font-size: .74rem; letter-spacing: .15em; text-transform: uppercase; font-weight: 500; cursor: pointer; transition: all .3s; font-family: 'Jost', sans-serif; }
    .btn-outline-light:hover { border-color: var(--gold2); color: var(--gold2); }

    /* Marquee */
    .marquee-wrap { background: var(--gold); overflow: hidden; white-space: nowrap; padding: .85rem 0; border-top: 1px solid rgba(15,13,10,.08); }
    .marquee-track { display: inline-block; animation: marquee 30s linear infinite; }
    .marquee-track s { display: inline-block; padding: 0 3rem; font-size: .7rem; letter-spacing: .25em; text-transform: uppercase; color: var(--ink); font-weight: 600; text-decoration: none; }
    .marquee-track s::after { content: ' · '; padding: 0 1rem; }
    @keyframes marquee { to { transform: translateX(-50%); } }

    /* Feature strip */
    .feature-strip { display: grid; grid-template-columns: repeat(4,1fr); border-top: 1px solid var(--sand3); border-bottom: 1px solid var(--sand3); }
    .feature-item { padding: 2.2rem 1.5rem; text-align: center; border-right: 1px solid var(--sand3); transition: background .3s; }
    .feature-item:last-child { border-right: none; }
    .feature-item:hover { background: var(--sand); }
    .feature-icon-svg { margin: 0 auto .8rem; display: block; color: var(--gold); }
    .feature-title { font-family: 'Cormorant Garamond', serif; font-size: 1rem; font-weight: 600; margin-bottom: .35rem; }
    .feature-desc { font-size: .76rem; color: var(--muted); line-height: 1.6; }

    /* Layout helpers */
    .container { max-width: 1320px; margin: 0 auto; padding: 0 5rem; }
    .section-pad { padding: 7rem 0; }
    .eyebrow { font-size: .68rem; letter-spacing: .3em; text-transform: uppercase; color: var(--gold); font-weight: 500; margin-bottom: 1rem; }
    .section-heading { font-family: 'Cormorant Garamond', serif; font-size: clamp(2rem, 3.5vw, 3.2rem); font-weight: 300; line-height: 1.2; color: var(--ink); }
    .section-heading em { font-style: italic; color: var(--gold3); }

    /* Categories */
    #shop { background: var(--white); }
    .cats-grid { display: grid; grid-template-columns: repeat(5,1fr); gap: 1.5rem; margin-top: 3.5rem; }
    .cat-card { position: relative; overflow: hidden; cursor: pointer; aspect-ratio: 3/4; border: 1px solid var(--sand3); transition: transform .4s cubic-bezier(.25,.8,.25,1), box-shadow .4s; }
    .cat-card:hover { transform: translateY(-6px); box-shadow: 0 20px 48px rgba(15,13,10,.14); }
    .cat-card img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s ease; display: block; }
    .cat-card:hover img { transform: scale(1.06); }
    .cat-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(15,13,10,.72) 0%, transparent 55%); display: flex; flex-direction: column; justify-content: flex-end; padding: 1.5rem; }
    .cat-name { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; font-weight: 600; color: var(--white); }
    .cat-count { font-size: .68rem; color: rgba(245,239,230,.55); margin-top: .2rem; letter-spacing: .08em; }
    .cat-card.active .cat-overlay { outline: 2px solid var(--gold); outline-offset: -2px; }

    /* Products */
    #collections { background: var(--sand); }
    .products-header { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 3rem; }
    .filter-pills { display: flex; gap: .5rem; flex-wrap: wrap; }
    .pill { background: none; border: 1px solid var(--sand3); color: var(--muted); padding: .4rem 1rem; font-size: .7rem; letter-spacing: .1em; text-transform: uppercase; cursor: pointer; font-family: 'Jost', sans-serif; font-weight: 500; transition: all .3s; }
    .pill:hover, .pill.active { background: var(--ink); border-color: var(--ink); color: var(--sand); }

    .products-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 2px; background: var(--sand3); }
    .product-card { background: var(--white); position: relative; overflow: hidden; cursor: pointer; display: flex; flex-direction: column; transition: box-shadow .35s; }
    .product-card:hover { box-shadow: inset 0 0 0 1px var(--gold); }
    .product-img-wrap { position: relative; overflow: hidden; aspect-ratio: 4/5; background: var(--sand2); }
    .product-img-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .6s cubic-bezier(.25,.8,.25,1); }
    .product-card:hover .product-img-wrap img { transform: scale(1.05); }
    .product-badge-wrap { position: absolute; top: 1rem; left: 1rem; display: flex; flex-direction: column; gap: .4rem; z-index: 2; }
    .badge { font-size: .6rem; letter-spacing: .12em; text-transform: uppercase; padding: .28rem .65rem; font-weight: 600; }
    .badge-sale { background: var(--blush); color: #fff; }
    .badge-new { background: var(--ink); color: var(--sand); }
    .badge-limited { background: var(--gold); color: var(--ink); }
    .product-actions { position: absolute; right: 1rem; top: 1rem; display: flex; flex-direction: column; gap: .4rem; z-index: 2; opacity: 0; transform: translateX(8px); transition: opacity .3s, transform .3s; }
    .product-card:hover .product-actions { opacity: 1; transform: translateX(0); }
    .p-action-btn { width: 36px; height: 36px; background: rgba(253,250,246,.92); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; color: var(--ink); transition: all .3s; backdrop-filter: blur(4px); }
    .p-action-btn:hover, .p-action-btn.on { background: var(--ink); color: var(--sand); }
    .product-body { padding: 1.4rem; flex: 1; display: flex; flex-direction: column; }
    .product-brand { font-size: .65rem; letter-spacing: .2em; text-transform: uppercase; color: var(--muted); margin-bottom: .4rem; }
    .product-name { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; font-weight: 600; line-height: 1.3; margin-bottom: .5rem; }
    .product-desc { font-size: .8rem; color: var(--muted); line-height: 1.65; flex: 1; margin-bottom: 1.1rem; }
    .product-footer { display: flex; align-items: center; justify-content: space-between; }
    .price-wrap { display: flex; align-items: baseline; gap: .4rem; }
    .price { font-family: 'Cormorant Garamond', serif; font-size: 1.3rem; font-weight: 600; color: var(--ink); }
    .price-old { font-size: .82rem; color: var(--muted); text-decoration: line-through; }
    .add-btn { background: var(--ink); color: var(--sand); border: none; padding: .55rem 1.1rem; font-size: .68rem; letter-spacing: .12em; text-transform: uppercase; font-weight: 500; cursor: pointer; transition: all .3s; font-family: 'Jost', sans-serif; white-space: nowrap; }
    .add-btn:hover { background: var(--gold3); }
    .add-btn.added { background: #2d6a4f; }

    /* Banner */
    .banner-full { position: relative; height: 520px; overflow: hidden; display: flex; align-items: center; }
    .banner-full img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
    .banner-overlay { position: absolute; inset: 0; background: linear-gradient(to right, rgba(15,13,10,.82) 0%, rgba(15,13,10,.15) 60%, transparent); }
    .banner-content { position: relative; z-index: 2; padding: 0 5rem; max-width: 560px; }
    .banner-eyebrow { font-size: .68rem; letter-spacing: .3em; text-transform: uppercase; color: var(--gold2); margin-bottom: 1rem; }
    .banner-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(2rem,4vw,3.5rem); font-weight: 300; line-height: 1.12; color: var(--white); margin-bottom: 1.2rem; }
    .banner-body { color: rgba(245,239,230,.68); line-height: 1.78; margin-bottom: 2rem; font-size: .88rem; }

    /* About */
    #about { display: grid; grid-template-columns: 1fr 1fr; }
    .about-img { position: relative; min-height: 600px; overflow: hidden; }
    .about-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .about-img-accent { position: absolute; bottom: 3rem; right: -2rem; width: 200px; height: 260px; overflow: hidden; border: 4px solid var(--white); box-shadow: 0 16px 48px rgba(15,13,10,.22); }
    .about-img-accent img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .about-content { background: var(--ink); color: var(--sand); display: flex; flex-direction: column; justify-content: center; padding: 7rem 5rem; }
    .about-eyebrow { font-size: .68rem; letter-spacing: .3em; text-transform: uppercase; color: var(--gold2); margin-bottom: 1.5rem; }
    .about-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(2rem,3vw,2.8rem); font-weight: 300; line-height: 1.2; margin-bottom: 1.4rem; }
    .about-title em { font-style: italic; color: var(--gold2); }
    .about-body { color: rgba(217,206,191,.65); line-height: 1.82; font-size: .88rem; margin-bottom: 2rem; }
    .about-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 3rem; border-top: 1px solid rgba(217,206,191,.12); padding-top: 2rem; }
    .stat-num { font-family: 'Cormorant Garamond', serif; font-size: 2.3rem; font-weight: 300; color: var(--gold2); display: block; }
    .stat-label { font-size: .68rem; letter-spacing: .15em; text-transform: uppercase; color: rgba(217,206,191,.45); margin-top: .2rem; }

    /* Testimonials */
    #testimonials { background: var(--sand2); }
    .testimonials-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 2rem; margin-top: 3.5rem; }
    .tcard { background: var(--white); padding: 2.5rem; position: relative; border: 1px solid var(--sand3); transition: box-shadow .35s, transform .35s; }
    .tcard:hover { box-shadow: 0 12px 40px rgba(15,13,10,.1); transform: translateY(-4px); }
    .tcard-stars { display: flex; gap: 3px; margin-bottom: 1.4rem; }
    .tcard-text { font-family: 'Cormorant Garamond', serif; font-size: 1.08rem; font-style: italic; line-height: 1.75; color: var(--ink2); margin-bottom: 1.8rem; }
    .tcard-author { display: flex; align-items: center; gap: 1rem; }
    .author-img { width: 44px; height: 44px; border-radius: 50%; overflow: hidden; background: var(--sand3); flex-shrink: 0; }
    .author-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .author-name { font-weight: 600; font-size: .86rem; }
    .author-info { font-size: .72rem; color: var(--muted); margin-top: .15rem; }
    .tcard-quote { position: absolute; top: 1.5rem; right: 1.8rem; font-family: 'Cormorant Garamond', serif; font-size: 4rem; color: var(--sand2); line-height: 1; user-select: none; }

    /* Blog */
    #blog { background: var(--white); }
    .blog-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 2rem; margin-top: 3.5rem; }
    .blog-card { cursor: pointer; transition: transform .35s; }
    .blog-card:hover { transform: translateY(-4px); }
    .blog-img { aspect-ratio: 3/2; overflow: hidden; background: var(--sand2); margin-bottom: 1.4rem; }
    .blog-img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .6s; }
    .blog-card:hover .blog-img img { transform: scale(1.05); }
    .blog-cat { font-size: .66rem; letter-spacing: .2em; text-transform: uppercase; color: var(--gold); margin-bottom: .55rem; }
    .blog-title { font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; font-weight: 600; line-height: 1.35; margin-bottom: .5rem; }
    .blog-meta { font-size: .73rem; color: var(--muted); }

    /* Contact */
    #contact { background: var(--ink); color: var(--sand); }
    .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7rem; align-items: start; }
    .contact-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(2rem,3vw,3rem); font-weight: 300; line-height: 1.2; margin-bottom: 1.4rem; }
    .contact-title em { font-style: italic; color: var(--gold2); }
    .contact-body { color: rgba(217,206,191,.6); line-height: 1.82; font-size: .88rem; margin-bottom: 2.5rem; }
    .contact-info { display: flex; flex-direction: column; gap: 1.1rem; margin-bottom: 3rem; }
    .contact-info-row { display: flex; gap: .9rem; align-items: flex-start; font-size: .86rem; color: rgba(217,206,191,.65); line-height: 1.6; }
    .contact-info-label { font-size: .62rem; letter-spacing: .18em; text-transform: uppercase; color: var(--gold2); min-width: 60px; margin-top: 2px; }
    .contact-form { display: flex; flex-direction: column; gap: 1.1rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.1rem; }
    .form-field { display: flex; flex-direction: column; gap: .4rem; }
    .form-label { font-size: .66rem; letter-spacing: .15em; text-transform: uppercase; color: rgba(217,206,191,.45); }
    .form-input { background: rgba(217,206,191,.05); border: 1px solid rgba(217,206,191,.1); color: var(--sand); padding: .82rem 1rem; font-size: .86rem; font-family: 'Jost', sans-serif; outline: none; transition: border-color .3s; }
    .form-input:focus { border-color: var(--gold2); }
    .form-input::placeholder { color: rgba(217,206,191,.25); }
    textarea.form-input { resize: vertical; min-height: 120px; }

    /* Newsletter */
    .newsletter { background: var(--gold); padding: 5rem; text-align: center; }
    .nl-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(1.8rem,3vw,2.8rem); font-weight: 300; color: var(--ink); margin-bottom: .7rem; }
    .nl-sub { font-size: .86rem; color: rgba(15,13,10,.6); margin-bottom: 2.5rem; }
    .nl-form { display: flex; max-width: 440px; margin: 0 auto; }
    .nl-input { flex: 1; padding: .9rem 1.4rem; border: none; background: rgba(15,13,10,.09); color: var(--ink); font-family: 'Jost', sans-serif; font-size: .86rem; outline: none; }
    .nl-input::placeholder { color: rgba(15,13,10,.4); }
    .nl-btn { background: var(--ink); color: var(--sand); border: none; padding: .9rem 1.8rem; font-size: .73rem; letter-spacing: .12em; text-transform: uppercase; font-weight: 600; cursor: pointer; font-family: 'Jost', sans-serif; white-space: nowrap; transition: background .3s; }
    .nl-btn:hover { background: var(--gold3); }

    /* Footer */
    footer { background: var(--ink2); color: var(--sand); }
    .footer-top { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 4rem; padding: 5rem; border-bottom: 1px solid rgba(217,206,191,.07); }
    .footer-logo { font-family: 'Cormorant Garamond', serif; font-size: 1.55rem; font-weight: 700; color: var(--sand); margin-bottom: .9rem; }
    .footer-logo em { font-style: italic; color: var(--gold2); font-weight: 300; }
    .footer-desc { font-size: .81rem; color: rgba(217,206,191,.45); line-height: 1.72; margin-bottom: 1.5rem; }
    .footer-socials { display: flex; gap: .6rem; }
    .social-link { width: 32px; height: 32px; border: 1px solid rgba(217,206,191,.14); display: flex; align-items: center; justify-content: center; font-size: .62rem; letter-spacing: .05em; color: rgba(217,206,191,.45); cursor: pointer; transition: all .3s; text-transform: uppercase; }
    .social-link:hover { border-color: var(--gold); color: var(--gold); }
    .footer-col-title { font-size: .67rem; letter-spacing: .22em; text-transform: uppercase; color: rgba(217,206,191,.35); margin-bottom: 1.4rem; }
    .footer-col-links { list-style: none; display: flex; flex-direction: column; gap: .7rem; }
    .footer-col-links a { font-size: .82rem; color: rgba(217,206,191,.5); text-decoration: none; transition: color .3s; cursor: pointer; }
    .footer-col-links a:hover { color: var(--gold2); }
    .footer-bottom { display: flex; align-items: center; justify-content: space-between; padding: 1.8rem 5rem; }
    .footer-copy { font-size: .74rem; color: rgba(217,206,191,.28); }
    .footer-legal { display: flex; gap: 2rem; }
    .footer-legal a { font-size: .74rem; color: rgba(217,206,191,.28); text-decoration: none; cursor: pointer; transition: color .3s; }
    .footer-legal a:hover { color: var(--gold2); }

    /* Cart drawer */
    .drawer-overlay { position: fixed; inset: 0; background: rgba(15,13,10,.45); z-index: 3999; opacity: 0; pointer-events: none; transition: opacity .4s; backdrop-filter: blur(4px); }
    .drawer-overlay.on { opacity: 1; pointer-events: all; }
    .cart-drawer { position: fixed; right: 0; top: 0; bottom: 0; width: 440px; background: var(--white); z-index: 4000; transform: translateX(100%); transition: transform .45s cubic-bezier(.77,0,.18,1); display: flex; flex-direction: column; }
    .cart-drawer.on { transform: translateX(0); }
    .drawer-head { display: flex; align-items: center; justify-content: space-between; padding: 1.5rem 2rem; border-bottom: 1px solid var(--sand3); flex-shrink: 0; }
    .drawer-title { font-family: 'Cormorant Garamond', serif; font-size: 1.4rem; font-weight: 600; }
    .close-btn { background: none; border: none; cursor: pointer; font-size: 1.5rem; color: var(--muted); line-height: 1; transition: color .3s; }
    .close-btn:hover { color: var(--ink); }
    .drawer-items { flex: 1; overflow-y: auto; padding: 1.5rem 2rem; }
    .empty-cart { text-align: center; padding: 4rem 2rem; }
    .empty-msg { font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; color: var(--muted); margin-bottom: .5rem; }
    .empty-sub { font-size: .8rem; color: var(--muted); }
    .cart-item { display: flex; gap: 1.1rem; padding: 1.2rem 0; border-bottom: 1px solid var(--sand2); align-items: flex-start; }
    .cart-item-img { width: 80px; height: 96px; object-fit: cover; flex-shrink: 0; background: var(--sand2); display: block; }
    .ci-info { flex: 1; }
    .ci-brand { font-size: .63rem; letter-spacing: .15em; text-transform: uppercase; color: var(--muted); }
    .ci-name { font-family: 'Cormorant Garamond', serif; font-size: 1rem; font-weight: 600; margin: .2rem 0; }
    .ci-price { font-size: .88rem; color: var(--gold3); font-weight: 500; }
    .ci-qty { display: flex; align-items: center; gap: .45rem; margin-top: .7rem; }
    .qty-btn { width: 26px; height: 26px; border: 1px solid var(--sand3); background: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: .9rem; transition: all .2s; }
    .qty-btn:hover { border-color: var(--ink); background: var(--ink); color: var(--sand); }
    .qty-n { font-size: .85rem; min-width: 20px; text-align: center; }
    .ci-remove { background: none; border: none; cursor: pointer; font-size: .68rem; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); text-decoration: underline; padding: 0; margin-top: .5rem; display: block; font-family: 'Jost', sans-serif; transition: color .3s; }
    .ci-remove:hover { color: var(--blush); }
    .drawer-footer { border-top: 1px solid var(--sand3); padding: 1.5rem 2rem; flex-shrink: 0; }
    .totals { display: flex; flex-direction: column; gap: .55rem; margin-bottom: 1.4rem; }
    .total-row { display: flex; justify-content: space-between; font-size: .83rem; color: var(--muted); }
    .total-grand { font-family: 'Cormorant Garamond', serif; font-size: 1.25rem; font-weight: 600; color: var(--ink); }
    .checkout-btn { width: 100%; padding: 1rem; background: var(--ink); color: var(--sand); border: none; font-size: .76rem; letter-spacing: .15em; text-transform: uppercase; font-weight: 600; cursor: pointer; font-family: 'Jost', sans-serif; transition: background .3s; }
    .checkout-btn:hover { background: var(--gold3); }

    /* Modal */
    .modal-wrap { position: fixed; inset: 0; background: rgba(15,13,10,.6); z-index: 6000; display: flex; align-items: center; justify-content: center; padding: 2rem; backdrop-filter: blur(6px); animation: mfade .2s ease; }
    @keyframes mfade { from{opacity:0} to{opacity:1} }
    .modal-box { background: var(--white); max-width: 480px; width: 100%; padding: 3rem; position: relative; animation: mslide .3s cubic-bezier(.25,.8,.25,1); }
    @keyframes mslide { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
    .modal-close { position: absolute; top: 1.2rem; right: 1.5rem; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--muted); line-height: 1; transition: color .3s; }
    .modal-close:hover { color: var(--ink); }
    .modal-eyebrow { font-size: .66rem; letter-spacing: .25em; text-transform: uppercase; color: var(--gold); margin-bottom: .9rem; }
    .modal-title { font-family: 'Cormorant Garamond', serif; font-size: 1.9rem; font-weight: 300; margin-bottom: .7rem; }
    .modal-body-text { font-size: .86rem; color: var(--muted); line-height: 1.7; margin-bottom: 2rem; }
    .modal-form { display: flex; flex-direction: column; gap: .9rem; }
    .m-input { background: var(--sand); border: 1px solid var(--sand3); color: var(--ink); padding: .82rem 1rem; font-size: .86rem; font-family: 'Jost', sans-serif; outline: none; transition: border-color .3s; width: 100%; }
    .m-input:focus { border-color: var(--gold); }
    .m-input::placeholder { color: var(--muted); }
    .m-btn { width: 100%; padding: .92rem; background: var(--ink); color: var(--sand); border: none; font-size: .76rem; letter-spacing: .15em; text-transform: uppercase; font-weight: 600; cursor: pointer; font-family: 'Jost', sans-serif; transition: background .3s; }
    .m-btn:hover { background: var(--gold3); }
    .m-alt { text-align: center; font-size: .78rem; color: var(--muted); margin-top: .5rem; }
    .m-alt span { color: var(--gold3); cursor: pointer; text-decoration: underline; }

    /* ── Quick View Modal ── */
    .qv-overlay {
      position: fixed; inset: 0; z-index: 7000;
      background: rgba(15,13,10,.55);
      backdrop-filter: blur(10px);
      display: flex; align-items: center; justify-content: center;
      padding: 1.5rem;
      animation: qvFadeIn .3s ease;
    }
    @keyframes qvFadeIn { from{opacity:0} to{opacity:1} }

    .qv-panel {
      background: var(--white);
      width: 100%; max-width: 980px;
      max-height: 92vh;
      display: grid; grid-template-columns: 1fr 1fr;
      overflow: hidden;
      position: relative;
      animation: qvSlide .4s cubic-bezier(.22,1,.36,1);
      box-shadow: 0 32px 80px rgba(15,13,10,.28);
    }
    @keyframes qvSlide { from{opacity:0;transform:translateY(40px) scale(.97)} to{opacity:1;transform:translateY(0) scale(1)} }

    .qv-close {
      position: absolute; top: 1.25rem; right: 1.25rem; z-index: 10;
      width: 36px; height: 36px;
      background: var(--white); border: 1px solid var(--sand3);
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; font-size: 1.1rem; color: var(--muted);
      transition: all .25s; line-height: 1;
    }
    .qv-close:hover { background: var(--ink); color: var(--sand); border-color: var(--ink); }

    /* ── Left: Image Gallery ── */
    .qv-gallery { background: var(--sand2); position: relative; overflow: hidden; display: flex; flex-direction: column; }

    .qv-main-img-wrap {
      flex: 1; overflow: hidden; position: relative; cursor: zoom-in;
    }
    .qv-main-img {
      width: 100%; height: 100%; object-fit: cover; display: block;
      transition: transform .6s cubic-bezier(.25,.8,.25,1), opacity .35s;
    }
    .qv-main-img.switching { opacity: 0; transform: scale(1.04); }
    .qv-main-img-wrap:hover .qv-main-img { transform: scale(1.06); }
    .qv-main-img-wrap.zoomed { cursor: zoom-out; }
    .qv-main-img-wrap.zoomed .qv-main-img { transform: scale(1.6); }

    .qv-badge-float {
      position: absolute; top: 1.25rem; left: 1.25rem;
      font-size: .6rem; letter-spacing: .12em; text-transform: uppercase;
      padding: .28rem .7rem; font-weight: 600; z-index: 2;
    }

    .qv-thumbs {
      display: flex; gap: .5rem; padding: .75rem;
      background: var(--sand); border-top: 1px solid var(--sand3);
    }
    .qv-thumb {
      width: 64px; height: 64px; overflow: hidden; cursor: pointer;
      border: 2px solid transparent; transition: border-color .25s, transform .25s;
      flex-shrink: 0;
    }
    .qv-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .qv-thumb:hover { transform: translateY(-2px); border-color: var(--sand3); }
    .qv-thumb.active { border-color: var(--gold); }

    /* ── Right: Info ── */
    .qv-info {
      padding: 2.5rem 2.2rem;
      overflow-y: auto; display: flex; flex-direction: column; gap: 0;
    }
    .qv-info::-webkit-scrollbar { width: 3px; }
    .qv-info::-webkit-scrollbar-thumb { background: var(--sand3); }

    .qv-brand { font-size: .66rem; letter-spacing: .25em; text-transform: uppercase; color: var(--muted); margin-bottom: .5rem; }
    .qv-name { font-family: 'Cormorant Garamond', serif; font-size: 1.75rem; font-weight: 600; line-height: 1.2; margin-bottom: .75rem; color: var(--ink); }

    .qv-rating-row { display: flex; align-items: center; gap: .75rem; margin-bottom: 1.25rem; }
    .qv-rating-stars { display: flex; gap: 2px; }
    .qv-rating-count { font-size: .75rem; color: var(--muted); }

    .qv-price-row { display: flex; align-items: baseline; gap: .75rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--sand2); }
    .qv-price { font-family: 'Cormorant Garamond', serif; font-size: 2rem; font-weight: 600; color: var(--ink); }
    .qv-price-old { font-size: 1rem; color: var(--muted); text-decoration: line-through; }
    .qv-price-save { font-size: .72rem; background: var(--blush); color: #fff; padding: .2rem .6rem; letter-spacing: .08em; font-weight: 600; }

    .qv-desc { font-size: .88rem; color: var(--muted); line-height: 1.78; margin-bottom: 1.5rem; }

    .qv-tab-row { display: flex; gap: 0; border-bottom: 1px solid var(--sand2); margin-bottom: 1.25rem; }
    .qv-tab {
      background: none; border: none; padding: .6rem 1.2rem .6rem 0;
      font-size: .72rem; letter-spacing: .12em; text-transform: uppercase; font-weight: 500;
      color: var(--muted); cursor: pointer; font-family: 'Jost', sans-serif;
      position: relative; transition: color .25s;
    }
    .qv-tab::after { content:''; position:absolute; bottom:-1px; left:0; right:0; height:2px; background:var(--gold); transform:scaleX(0); transition:transform .3s; }
    .qv-tab.active { color: var(--ink); }
    .qv-tab.active::after { transform: scaleX(1); }

    .qv-tab-content { font-size: .84rem; color: var(--muted); line-height: 1.75; margin-bottom: 1.5rem; }
    .qv-detail-list { list-style: none; display: flex; flex-direction: column; gap: .55rem; }
    .qv-detail-item { display: flex; align-items: flex-start; gap: .65rem; font-size: .83rem; color: var(--muted); }
    .qv-detail-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--gold); flex-shrink: 0; margin-top: 6px; }

    .qv-qty-row { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.25rem; }
    .qv-qty-label { font-size: .7rem; letter-spacing: .15em; text-transform: uppercase; color: var(--muted); min-width: 56px; }
    .qv-qty-ctrl { display: flex; align-items: center; border: 1px solid var(--sand3); }
    .qv-qty-btn { width: 36px; height: 36px; background: none; border: none; cursor: pointer; font-size: 1rem; color: var(--ink); transition: background .2s; display: flex; align-items: center; justify-content: center; }
    .qv-qty-btn:hover { background: var(--sand); }
    .qv-qty-num { width: 40px; text-align: center; font-size: .9rem; font-weight: 500; border-left: 1px solid var(--sand3); border-right: 1px solid var(--sand3); line-height: 36px; }

    .qv-actions { display: flex; gap: .75rem; margin-bottom: 1.5rem; }
    .qv-add-btn {
      flex: 1; padding: .95rem 1.5rem; background: var(--ink); color: var(--sand);
      border: none; font-size: .76rem; letter-spacing: .15em; text-transform: uppercase; font-weight: 600;
      cursor: pointer; font-family: 'Jost', sans-serif; transition: all .3s;
      display: flex; align-items: center; justify-content: center; gap: .6rem;
    }
    .qv-add-btn:hover { background: var(--gold3); }
    .qv-add-btn.added { background: #2d6a4f; }
    .qv-wish-btn {
      width: 48px; height: 48px; background: none; border: 1px solid var(--sand3);
      cursor: pointer; display: flex; align-items: center; justify-content: center;
      color: var(--muted); transition: all .3s; flex-shrink: 0;
    }
    .qv-wish-btn:hover, .qv-wish-btn.on { background: var(--ink); color: var(--sand); border-color: var(--ink); }

    .qv-delivery {
      display: flex; align-items: center; gap: .75rem;
      padding: 1rem; background: var(--sand); border: 1px solid var(--sand3);
      font-size: .78rem; color: var(--muted);
    }
    .qv-delivery strong { color: var(--ink); }

    /* Nav arrows on gallery */
    .qv-arrow {
      position: absolute; top: 50%; z-index: 3;
      width: 36px; height: 36px; background: rgba(253,250,246,.85); border: none;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; color: var(--ink); transition: all .25s;
      transform: translateY(-50%); backdrop-filter: blur(4px);
    }
    .qv-arrow:hover { background: var(--ink); color: var(--sand); }
    .qv-arrow-prev { left: .75rem; }
    .qv-arrow-next { right: .75rem; }

    /* Mobile qv */
    @media(max-width:700px){
      .qv-panel { grid-template-columns: 1fr; max-height: 95vh; overflow-y: auto; }
      .qv-gallery { min-height: 280px; }
      .qv-main-img-wrap { min-height: 260px; }
      .qv-info { padding: 1.5rem; }
      .qv-name { font-size: 1.4rem; }
      .qv-actions { flex-direction: column; }
      .qv-wish-btn { width: 100%; height: 44px; }
    }

    /* Toast */
    .toast-stack { position: fixed; bottom: 2rem; right: 2rem; z-index: 9000; display: flex; flex-direction: column; gap: .55rem; }
    .toast { background: var(--ink); color: var(--sand); padding: .85rem 1.3rem; font-size: .8rem; display: flex; align-items: center; gap: .7rem; max-width: 300px; box-shadow: 0 8px 32px rgba(15,13,10,.25); animation: tslide .3s cubic-bezier(.25,.8,.25,1); border-left: 2px solid var(--gold); }
    .toast.out { animation: tslide-out .3s forwards; }
    @keyframes tslide { from{opacity:0;transform:translateX(60px)} to{opacity:1;transform:translateX(0)} }
    @keyframes tslide-out { to{opacity:0;transform:translateX(60px)} }
    .toast-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--gold); flex-shrink: 0; }

    /* Reveal */
    .rv { opacity: 0; transform: translateY(22px); transition: opacity .7s ease, transform .7s ease; }
    .rv.vis { opacity: 1; transform: none; }

    /* ── Hamburger ── */
    .hamburger {
      display: none; flex-direction: column; gap: 5px;
      background: none; border: none; cursor: pointer; padding: 4px;
    }
    .hamburger span {
      display: block; width: 22px; height: 1.5px; background: var(--ink);
      transition: transform .35s, opacity .35s;
    }
    .hamburger.open span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
    .hamburger.open span:nth-child(2) { opacity: 0; }
    .hamburger.open span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

    /* Mobile nav drawer */
    .mobile-nav {
      display: none; position: fixed; inset: 0; top: 72px;
      background: rgba(253,250,246,.98); backdrop-filter: blur(12px);
      z-index: 999; flex-direction: column; align-items: center; justify-content: center;
      gap: 0; transform: translateY(-100%); transition: transform .45s cubic-bezier(.77,0,.18,1);
    }
    .mobile-nav.open { transform: translateY(0); }
    .mobile-nav a {
      display: block; width: 100%; text-align: center;
      padding: 1.2rem 2rem; font-size: 1.5rem;
      font-family: 'Cormorant Garamond', serif; font-weight: 300;
      color: var(--ink); text-decoration: none; border-bottom: 1px solid var(--sand2);
      cursor: pointer; transition: color .3s, background .3s;
    }
    .mobile-nav a:hover { color: var(--gold); background: var(--sand); }
    .mobile-nav-actions {
      display: flex; gap: 1rem; padding: 2rem; flex-wrap: wrap; justify-content: center;
    }

    /* ── TABLET (≤1200px) ── */
    @media(max-width:1200px){
      header { padding: 0 2.5rem; }
      .container { padding: 0 2.5rem; }
      .nav-links a { padding: 0 .9rem; font-size: .73rem; }
      .cats-grid { grid-template-columns: repeat(3,1fr); gap: 1.2rem; }
      .products-grid { grid-template-columns: repeat(2,1fr); }
      .footer-top { padding: 4rem 2.5rem; gap: 3rem; }
      .footer-bottom { padding: 1.5rem 2.5rem; }
      .newsletter { padding: 4rem 2.5rem; }
      .banner-content { padding: 0 3.5rem; max-width: 500px; }
      .about-content { padding: 5rem 3.5rem; }
      .about-img-accent { width: 160px; height: 210px; right: -1.5rem; }
      .contact-grid { gap: 4rem; }
    }

    /* ── SMALL LAPTOP (≤1024px) ── */
    @media(max-width:1024px){
      header { padding: 0 2rem; }
      .container { padding: 0 2rem; }
      .nav-links a { padding: 0 .75rem; font-size: .71rem; letter-spacing: .08em; }
      .nav-cta { padding: .55rem 1.1rem; font-size: .7rem; }
      .products-grid { grid-template-columns: repeat(2,1fr); }
      .footer-top { grid-template-columns: 1fr 1fr; gap: 2.5rem; padding: 3.5rem 2rem; }
      #home { grid-template-columns: 58% 42%; }
      .hero-left { padding: 6rem 3rem 4.5rem; }
      .about-content { padding: 5rem 3rem; }
      .banner-content { padding: 0 3rem; }
      .section-pad { padding: 5.5rem 0; }
    }

    /* ── TABLET PORTRAIT (≤900px) ── */
    @media(max-width:900px){
      body { cursor: auto; }
      .cur, .cur-ring { display: none; }

      /* Nav */
      .nav-links { display: none; }
      .nav-cta { display: none; }
      .hamburger { display: flex; }
      .mobile-nav { display: flex; }

      /* Hero */
      #home { grid-template-columns: 1fr; height: auto; min-height: 100svh; }
      .hero-left { min-height: 100svh; padding: 7rem 2rem 4rem; }
      .hero-right { display: none; }
      .hero-body { font-size: .9rem; max-width: 100%; }
      .hero-eyebrow { font-size: .65rem; }

      /* Shop categories */
      .cats-grid { grid-template-columns: repeat(2,1fr); gap: 1rem; }

      /* Products */
      .products-grid { grid-template-columns: repeat(2,1fr); }
      .products-header { flex-direction: column; align-items: flex-start; gap: 1.5rem; }
      .filter-pills { gap: .4rem; }

      /* Banner */
      .banner-full { height: 420px; }
      .banner-content { padding: 0 2rem; max-width: 100%; }
      .banner-title { font-size: 1.9rem; }

      /* About */
      #about { grid-template-columns: 1fr; }
      .about-img { min-height: 340px; order: 1; }
      .about-img-accent { display: none; }
      .about-content { order: 2; padding: 4rem 2rem; }
      .about-stats { grid-template-columns: 1fr 1fr; gap: 1.5rem; }

      /* Testimonials */
      .testimonials-grid { grid-template-columns: 1fr; gap: 1.5rem; }

      /* Blog */
      .blog-grid { grid-template-columns: 1fr; gap: 2rem; }

      /* Contact */
      #contact .container { padding: 0 2rem; }
      .contact-grid { grid-template-columns: 1fr; gap: 3rem; }

      /* Feature strip */
      .feature-strip { grid-template-columns: 1fr 1fr; }
      .feature-item:nth-child(2) { border-right: none; }
      .feature-item:nth-child(3) { border-top: 1px solid var(--sand3); }
      .feature-item:nth-child(4) { border-top: 1px solid var(--sand3); }

      /* Footer */
      .footer-top { grid-template-columns: 1fr 1fr; padding: 3rem 2rem; gap: 2rem; }
      .footer-bottom { flex-direction: column; gap: 1rem; text-align: center; padding: 1.5rem 2rem; }
      .footer-legal { justify-content: center; }

      /* Newsletter */
      .newsletter { padding: 3.5rem 2rem; }
      .nl-form { flex-direction: column; max-width: 100%; }
      .nl-btn { width: 100%; padding: 1rem; }

      /* Cart */
      .cart-drawer { width: 100%; max-width: 100%; }

      /* Section */
      .section-pad { padding: 4.5rem 0; }
      .container { padding: 0 1.5rem; }
    }

    /* ── MOBILE (≤600px) ── */
    @media(max-width:600px){
      header { padding: 0 1.25rem; height: 64px; }
      .mobile-nav { top: 64px; }

      /* Hero */
      .hero-left { padding: 6rem 1.25rem 3.5rem; }
      .hero-title { font-size: 2.6rem; }
      .hero-body { font-size: .875rem; }
      .hero-btns { flex-direction: column; }
      .btn-gold, .btn-outline, .btn-outline-light { width: 100%; text-align: center; padding: .85rem 1.5rem; }

      /* Marquee */
      .marquee-track s { padding: 0 1.5rem; font-size: .65rem; }

      /* Feature strip */
      .feature-strip { grid-template-columns: 1fr; }
      .feature-item { border-right: none !important; border-top: 1px solid var(--sand3); }
      .feature-item:first-child { border-top: none; }
      .feature-item { padding: 1.75rem 1.25rem; }

      /* Categories */
      .cats-grid { grid-template-columns: 1fr 1fr; gap: .75rem; }
      .cat-name { font-size: 1rem; }

      /* Products */
      .products-grid { grid-template-columns: 1fr; gap: 0; }
      .products-header { margin-bottom: 2rem; }
      .filter-pills { display: none; }
      .section-heading { font-size: 1.9rem; }

      /* Product card adjustments */
      .product-img-wrap { aspect-ratio: 4/3; }
      .product-body { padding: 1.1rem; }
      .product-name { font-size: 1.05rem; }
      .product-desc { display: none; }
      .price { font-size: 1.2rem; }
      .add-btn { font-size: .65rem; padding: .5rem .9rem; }

      /* Banner */
      .banner-full { height: 480px; align-items: flex-end; }
      .banner-content { padding: 0 1.25rem 3rem; }
      .banner-title { font-size: 1.7rem; }
      .banner-body { display: none; }
      .banner-btns { flex-direction: column; gap: .75rem; }
      .banner-btns .btn-gold, .banner-btns .btn-outline-light { text-align: center; }

      /* About */
      .about-img { min-height: 280px; }
      .about-content { padding: 3rem 1.25rem; }
      .about-title { font-size: 1.75rem; }
      .about-stats { grid-template-columns: 1fr 1fr; gap: 1.2rem; }
      .stat-num { font-size: 1.8rem; }

      /* Testimonials */
      .tcard { padding: 1.8rem; }
      .tcard-text { font-size: 1rem; }

      /* Blog */
      .blog-title { font-size: 1.1rem; }

      /* Contact */
      .contact-title { font-size: 1.8rem; }
      .form-row { grid-template-columns: 1fr; gap: .9rem; }
      .contact-info-row { flex-direction: column; gap: .25rem; }
      .contact-info-label { min-width: unset; }

      /* Footer */
      .footer-top { grid-template-columns: 1fr; gap: 2rem; padding: 2.5rem 1.25rem; }
      .footer-bottom { padding: 1.25rem; }
      .footer-legal { flex-wrap: wrap; justify-content: center; gap: 1rem; }

      /* Newsletter */
      .newsletter { padding: 3rem 1.25rem; }
      .nl-title { font-size: 1.7rem; }

      /* Cart drawer */
      .drawer-head { padding: 1.25rem 1.25rem; }
      .drawer-items { padding: 1rem 1.25rem; }
      .drawer-footer { padding: 1.25rem; }

      /* Modal */
      .modal-box { padding: 2rem 1.5rem; }
      .modal-title { font-size: 1.6rem; }

      /* Section */
      .section-pad { padding: 3.5rem 0; }
      .container { padding: 0 1.25rem; }
    }

    /* ── SMALL MOBILE (≤380px) ── */
    @media(max-width:380px){
      .hero-title { font-size: 2.2rem; }
      .cats-grid { grid-template-columns: 1fr; }
      .about-stats { grid-template-columns: 1fr; }
      .footer-legal { flex-direction: column; gap: .75rem; }
    }
  `}</style>
);

/* ─── DATA ───────────────────────────────────────────────────────────────────── */
const NAV_LINKS = [
  { id: "home",         label: "Home" },
  { id: "shop",         label: "Shop" },
  { id: "collections",  label: "Collections" },
  { id: "about",        label: "About" },
  { id: "testimonials", label: "Reviews" },
  { id: "blog",         label: "Journal" },
  { id: "contact",      label: "Contact" },
];

const CATEGORIES = [
  { id: "all",      label: "All Gifts",  count: "120+ gifts", img: "https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=500" },
  { id: "luxury",   label: "Luxury",     count: "34 gifts",   img: "https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=500" },
  { id: "romantic", label: "Romantic",   count: "28 gifts",   img: "https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=500" },
  { id: "wellness", label: "Wellness",   count: "22 gifts",   img: "https://images.pexels.com/photos/3737588/pexels-photo-3737588.jpeg?auto=compress&cs=tinysrgb&w=500" },
  { id: "gourmet",  label: "Gourmet",    count: "19 gifts",   img: "https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg?auto=compress&cs=tinysrgb&w=500" },
];

const PRODUCTS = [
  {
    id:1, brand:"Maison Lueur", name:"Artisan Candle Gift Set", price:89, old:null, cat:"luxury", badge:"bestseller",
    img:"https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&w=900",
    imgs:[
      "https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/3270223/pexels-photo-3270223.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/6707628/pexels-photo-6707628.jpeg?auto=compress&cs=tinysrgb&w=900",
    ],
    desc:"Hand-poured soy candles in amber vessels, infused with rose, sandalwood and amber. Presented in a signature linen box.",
    longDesc:"Each candle in this curated set is hand-poured in small batches using 100% natural soy wax. The trio features our signature Rose & Oud, Sandalwood Dusk, and Amber Grove scents — each with a 45-hour burn time. Presented in a reusable amber glass vessel finished with a hand-tied linen ribbon.",
    details:["100% natural soy wax","Lead-free cotton wick","45-hour burn time per candle","Set of 3 vessels — 200ml each","Hand-poured in London"],
    rating:5, reviews:234, deliveryDays:"2–3",
  },
  {
    id:2, brand:"Botanica", name:"Dried Flower Arrangement", price:125, old:160, cat:"romantic", badge:"sale",
    img:"https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=900",
    imgs:[
      "https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=900",
    ],
    desc:"Sustainably sourced pampas grass, dried roses and eucalyptus in a ceramic vase — a timeless centrepiece.",
    longDesc:"Our Botanica arrangement is lovingly assembled by hand using sustainably harvested dried botanicals. Featuring ivory pampas grass, preserved garden roses in blush and champagne tones, and silvery eucalyptus sprigs. Supplied in a matte white ceramic vase — no watering required, beauty that lasts for years.",
    details:["Preserved for 2–3 years","Sustainably sourced botanicals","Handassembled in small batches","Matte ceramic vase included","Arrangement height: approx. 55cm"],
    rating:5, reviews:187, deliveryDays:"3–5",
  },
  {
    id:3, brand:"La Patisserie", name:"Belgian Chocolate Collection", price:65, old:null, cat:"gourmet", badge:"new",
    img:"https://images.pexels.com/photos/65882/chocolate-dark-coffee-confiserie-65882.jpeg?auto=compress&cs=tinysrgb&w=900",
    imgs:[
      "https://images.pexels.com/photos/65882/chocolate-dark-coffee-confiserie-65882.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=900",
    ],
    desc:"Forty hand-crafted pralines in dark, milk and white chocolate. Packaged in a custom keepsake gift box.",
    longDesc:"Sourced from the finest Belgian couverture chocolate, each praline is crafted by our master chocolatier using traditional tempering methods. The collection spans dark chocolate ganache, milk chocolate caramel, and white chocolate raspberry — 40 pieces arranged in a silk-lined keepsake box that doubles as a jewellery tray.",
    details:["40 hand-crafted pralines","Belgian couverture chocolate","Dark, milk & white varieties","Silk-lined keepsake box","Best before: 60 days"],
    rating:4, reviews:143, deliveryDays:"1–2",
  },
  {
    id:4, brand:"Maison", name:"Silk Scarf & Perfume Set", price:210, old:null, cat:"luxury", badge:"limited",
    img:"https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?auto=compress&cs=tinysrgb&w=900",
    imgs:[
      "https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=900",
    ],
    desc:"100% mulberry silk scarf paired with a 50ml Eau de Parfum, presented in our signature ribbon gift box.",
    longDesc:"This limited-edition set pairs our hand-rolled 100% mulberry silk scarf — printed with an exclusive botanical motif — with a 50ml Eau de Parfum from our Maison collection. The fragrance opens with bergamot and peony, settling into a warm base of white musk and cedarwood. Arrives in our signature black lacquer gift box.",
    details:["100% grade 6A mulberry silk","90×90cm scarf, hand-rolled edges","50ml Eau de Parfum — 3 notes","Signature black lacquer box","Limited to 200 sets globally"],
    rating:5, reviews:92, deliveryDays:"2–3",
  },
  {
    id:5, brand:"Botanica", name:"Spa & Wellness Hamper", price:149, old:195, cat:"wellness", badge:"sale",
    img:"https://images.pexels.com/photos/3737588/pexels-photo-3737588.jpeg?auto=compress&cs=tinysrgb&w=900",
    imgs:[
      "https://images.pexels.com/photos/3737588/pexels-photo-3737588.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/3188/relaxation-bath-candlelight-candels.jpg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/3188/relaxation-bath-candlelight-candels.jpg?auto=compress&cs=tinysrgb&w=900",
    ],
    desc:"Organic bath salts, a jade roller, essential oil blend and a cotton robe — a complete self-care ritual.",
    longDesc:"The ultimate sanctuary gift. Our Spa & Wellness Hamper brings together a curated selection of COSMOS-certified organic products: Himalayan rose bath salts, a pure jade facial roller, a 30ml essential oil blend (lavender, eucalyptus & ylang-ylang), and a 100% Turkish cotton robe. Arranged in a reusable wicker hamper.",
    details:["COSMOS certified organic","Pure jade facial roller","100% Turkish cotton robe","30ml essential oil blend","Reusable wicker hamper"],
    rating:5, reviews:316, deliveryDays:"2–4",
  },
  {
    id:6, brand:"Cellar Select", name:"Vintage Wine & Cheese Board", price:185, old:null, cat:"gourmet", badge:null,
    img:"https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg?auto=compress&cs=tinysrgb&w=900",
    imgs:[
      "https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/2664149/pexels-photo-2664149.jpeg?auto=compress&cs=tinysrgb&w=900",
      "https://images.pexels.com/photos/2664149/pexels-photo-2664149.jpeg?auto=compress&cs=tinysrgb&w=900",
    ],
    desc:"Two reserve bottles from Bordeaux and Tuscany with an artisan acacia wood charcuterie board.",
    longDesc:"A gift for the true connoisseur. We have selected a 2019 Château Margaux Cru Bourgeois and a 2020 Brunello di Montalcino from an acclaimed Tuscan estate, paired with a hand-finished acacia wood charcuterie board engraved with the GiftCraft crest. Packaged in a wooden wine crate lined with straw.",
    details:["2019 Château Margaux Cru Bourgeois","2020 Brunello di Montalcino","Hand-engraved acacia board (40×28cm)","Wooden crate presentation","Age verification required at delivery"],
    rating:4, reviews:78, deliveryDays:"3–5",
  },
];

const TESTIMONIALS = [
  { text:"GiftCraft transformed our corporate gifting programme. Every client who received a hamper commented on the extraordinary presentation and quality. It simply reflects the level of care we put into our relationships.", name:"Alexandra H.", info:"Director, Apex Group · Dubai", img:"https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200", stars:5 },
  { text:"I ordered the Spa Hamper for my mother's birthday. She called me in tears — in the best way. The packaging was so beautiful she kept the box. I've now ordered three times and won't go anywhere else.", name:"James Whitfield", info:"Verified Buyer · London", img:"https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200", stars:5 },
  { text:"The attention to detail is unparalleled. From the hand-written note to the tissue paper layering — you can feel that real people who care deeply about craft are behind every single package.", name:"Nour Al-Rashidi", info:"Interior Designer · Riyadh", img:"https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200", stars:5 },
];

const BLOGS = [
  { cat:"Gift Guides",  title:"The Art of Gifting: How to Choose Meaningfully",           date:"February 10, 2025", img:"https://images.pexels.com/photos/6913069/pexels-photo-6913069.jpeg?auto=compress&cs=tinysrgb&w=700" },
  { cat:"Occasions",    title:"Anniversary Gifts That Actually Last a Lifetime",           date:"January 28, 2025",  img:"https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=700" },
  { cat:"Trends",       title:"Sustainable Luxury: Gifts That Give Back to the Earth",    date:"January 14, 2025",  img:"https://images.pexels.com/photos/5632371/pexels-photo-5632371.jpeg?auto=compress&cs=tinysrgb&w=700" },
];

/* ─── CURSOR ────────────────────────────────────────────────────────────────── */
const Cursor = () => {
  const curRef = useRef(null);
  const ringRef = useRef(null);
  useEffect(() => {
    const move = e => {
      if (curRef.current)  { curRef.current.style.left  = e.clientX + "px"; curRef.current.style.top  = e.clientY + "px"; }
      if (ringRef.current) { ringRef.current.style.left = e.clientX + "px"; ringRef.current.style.top = e.clientY + "px"; }
    };
    const ov = e => { if (e.target.closest("a,button")) ringRef.current?.classList.add("big"); };
    const ou = e => { if (e.target.closest("a,button")) ringRef.current?.classList.remove("big"); };
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", ov);
    document.addEventListener("mouseout", ou);
    return () => { window.removeEventListener("mousemove", move); document.removeEventListener("mouseover", ov); document.removeEventListener("mouseout", ou); };
  }, []);
  return (<><div className="cur" ref={curRef}/><div className="cur-ring" ref={ringRef}/></>);
};

/* ─── LOADING ───────────────────────────────────────────────────────────────── */
const Loading = ({ onDone }) => {
  const [pct, setPct] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    let v = 0;
    const t = setInterval(() => {
      v += Math.random() * 7 + 3;
      if (v >= 100) { v = 100; clearInterval(t); setTimeout(() => { setOut(true); setTimeout(onDone, 900); }, 300); }
      setPct(Math.min(v, 100));
    }, 70);
    return () => clearInterval(t);
  }, []);
  return (
    <div className={`loading${out ? " out" : ""}`}>
      <div className="l-wordmark">Gift<span>Craft</span></div>
      <div className="l-line-wrap"><div className="l-line" style={{ width: pct + "%" }}/></div>
      <div className="l-pct">{Math.round(pct)}%</div>
    </div>
  );
};

/* ─── TOAST ─────────────────────────────────────────────────────────────────── */
let tid = 0;
const useToast = () => {
  const [toasts, setToasts] = useState([]);
  const push = useCallback((msg) => {
    const id = ++tid;
    setToasts(t => [...t, { id, msg, out: false }]);
    setTimeout(() => setToasts(t => t.map(x => x.id === id ? { ...x, out: true } : x)), 2800);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3300);
  }, []);
  return { toasts, push };
};
const Toasts = ({ toasts }) => (
  <div className="toast-stack">
    {toasts.map(t => (
      <div key={t.id} className={`toast${t.out ? " out" : ""}`}>
        <span className="toast-dot"/>{t.msg}
      </div>
    ))}
  </div>
);

/* ─── STARS ─────────────────────────────────────────────────────────────────── */
const Stars = ({ n }) => (
  <div className="tcard-stars">
    {Array.from({ length: 5 }, (_, i) => (
      <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill={i < n ? "var(--gold)" : "none"} stroke="var(--gold)" strokeWidth="1.5">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
      </svg>
    ))}
  </div>
);

/* ─── SCROLL TO ─────────────────────────────────────────────────────────────── */
const goto = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth" }); };

/* ─── SAFE IMAGE (graceful fallback) ────────────────────────────────────────── */
const FALLBACKS = {
  candle:    "https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&w=900",
  flower:    "https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=900",
  choc:      "https://images.pexels.com/photos/65882/chocolate-dark-coffee-confiserie-65882.jpeg?auto=compress&cs=tinysrgb&w=900",
  perfume:   "https://images.pexels.com/photos/1190829/pexels-photo-1190829.jpeg?auto=compress&cs=tinysrgb&w=900",
  spa:       "https://images.pexels.com/photos/3737588/pexels-photo-3737588.jpeg?auto=compress&cs=tinysrgb&w=900",
  wine:      "https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg?auto=compress&cs=tinysrgb&w=900",
  gift:      "https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=700",
  wrap:      "https://images.pexels.com/photos/6913069/pexels-photo-6913069.jpeg?auto=compress&cs=tinysrgb&w=900",
  person1:   "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200",
  person2:   "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200",
  person3:   "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200",
};

const Img = ({ src, alt, fallback, className, style, loading, onClick }) => {
  const [err, setErr] = useState(false);
  const [cur, setCur] = useState(src);
  useEffect(() => { setCur(src); setErr(false); }, [src]);
  const handleErr = () => {
    if (!err && fallback && cur !== fallback) { setCur(fallback); setErr(true); }
  };
  return (
    <img
      src={cur} alt={alt || ""}
      className={className} style={style}
      loading={loading || "lazy"}
      onClick={onClick}
      onError={handleErr}
    />
  );
};

/* ─── ICON COMPONENTS ───────────────────────────────────────────────────────── */
const IconSearch    = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>;
const IconHeart     = ({ filled }) => <svg width="18" height="18" viewBox="0 0 24 24" fill={filled?"currentColor":"none"} stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const IconCart      = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>;
const IconEye       = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const IconCheck     = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>;
const IconTruck     = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>;
const IconGift      = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>;
const IconPen       = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>;
const IconReturn    = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.41"/></svg>;

/* ─── QUICK VIEW MODAL ──────────────────────────────────────────────────────── */
const QvStars = ({ n }) => (
  <div className="qv-rating-stars">
    {Array.from({ length: 5 }, (_, i) => (
      <svg key={i} width="13" height="13" viewBox="0 0 24 24"
        fill={i < n ? "var(--gold)" : "none"} stroke="var(--gold)" strokeWidth="1.5">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
      </svg>
    ))}
  </div>
);

const QuickView = ({ product, onClose, onAddToCart, onWishlist, isWishlisted, isAdded }) => {
  const [imgIdx, setImgIdx]   = useState(0);
  const [tab, setTab]         = useState("details");
  const [qty, setQty]         = useState(1);
  const [zoomed, setZoomed]   = useState(false);
  const [switching, setSwitching] = useState(false);

  const imgs = product.imgs || [product.img];

  const changeImg = useCallback((idx) => {
    if (idx === imgIdx) return;
    setSwitching(true);
    setTimeout(() => { setImgIdx(idx); setSwitching(false); }, 280);
  }, [imgIdx]);

  const prev = () => changeImg((imgIdx - 1 + imgs.length) % imgs.length);
  const next = () => changeImg((imgIdx + 1) % imgs.length);

  // keyboard nav & close on Escape
  useEffect(() => {
    const handler = e => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft")  prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [imgIdx]);

  const savings = product.old ? Math.round(((product.old - product.price) / product.old) * 100) : 0;

  return (
    <div className="qv-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="qv-panel">
        <button className="qv-close" onClick={onClose}>×</button>

        {/* ── Left: Gallery ── */}
        <div className="qv-gallery">
          <div
            className={`qv-main-img-wrap${zoomed ? " zoomed" : ""}`}
            onClick={() => setZoomed(z => !z)}
          >
            {product.badge && (
              <div className={`qv-badge-float badge badge-${product.badge === "bestseller" ? "new" : product.badge}`}>
                {product.badge === "bestseller" ? "Best Seller" : product.badge === "sale" ? "Sale" : product.badge === "new" ? "New" : "Limited"}
              </div>
            )}
            <img
              className={`qv-main-img${switching ? " switching" : ""}`}
              src={imgs[imgIdx]}
              alt={product.name}
              onError={e => { e.target.onerror = null; e.target.src = FALLBACKS.gift; }}
            />
            {imgs.length > 1 && (
              <>
                <button className="qv-arrow qv-arrow-prev" onClick={e => { e.stopPropagation(); prev(); }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
                </button>
                <button className="qv-arrow qv-arrow-next" onClick={e => { e.stopPropagation(); next(); }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
              </>
            )}
          </div>
          {imgs.length > 1 && (
            <div className="qv-thumbs">
              {imgs.map((src, i) => (
                <div key={i} className={`qv-thumb${imgIdx === i ? " active" : ""}`} onClick={() => changeImg(i)}>
                  <Img src={src} alt={`View ${i + 1}`} fallback={FALLBACKS.gift}/>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Right: Info ── */}
        <div className="qv-info">
          <div className="qv-brand">{product.brand}</div>
          <div className="qv-name">{product.name}</div>

          <div className="qv-rating-row">
            <QvStars n={product.rating || 5}/>
            <span className="qv-rating-count">{product.reviews} reviews</span>
          </div>

          <div className="qv-price-row">
            {product.old && <span className="qv-price-old">${product.old}</span>}
            <span className="qv-price">${product.price}</span>
            {savings > 0 && <span className="qv-price-save">Save {savings}%</span>}
          </div>

          <p className="qv-desc">{product.longDesc || product.desc}</p>

          {/* Tabs */}
          <div className="qv-tab-row">
            {["details", "delivery", "care"].map(t => (
              <button key={t} className={`qv-tab${tab === t ? " active" : ""}`} onClick={() => setTab(t)}>
                {t === "details" ? "What's Inside" : t === "delivery" ? "Delivery" : "Gift Options"}
              </button>
            ))}
          </div>

          <div className="qv-tab-content">
            {tab === "details" && (
              <ul className="qv-detail-list">
                {(product.details || [product.desc]).map((d, i) => (
                  <li key={i} className="qv-detail-item">
                    <span className="qv-detail-dot"/>
                    {d}
                  </li>
                ))}
              </ul>
            )}
            {tab === "delivery" && (
              <ul className="qv-detail-list">
                {[
                  `Standard delivery: ${product.deliveryDays || "2–5"} business days`,
                  "Express next-day delivery available at checkout",
                  "Free standard shipping on orders over $75",
                  "International delivery to 40+ countries",
                  "Real-time order tracking via email & SMS",
                ].map((d, i) => (
                  <li key={i} className="qv-detail-item"><span className="qv-detail-dot"/>{d}</li>
                ))}
              </ul>
            )}
            {tab === "care" && (
              <ul className="qv-detail-list">
                {[
                  "Complimentary signature gift wrapping included",
                  "Add a personalised handwritten note at checkout",
                  "Custom ribbon & wax seal available on request",
                  "Corporate bulk orders: contact hello@giftcraft.co",
                  "Gift receipts included — no prices on packaging",
                ].map((d, i) => (
                  <li key={i} className="qv-detail-item"><span className="qv-detail-dot"/>{d}</li>
                ))}
              </ul>
            )}
          </div>

          {/* Quantity */}
          <div className="qv-qty-row">
            <span className="qv-qty-label">Quantity</span>
            <div className="qv-qty-ctrl">
              <button className="qv-qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span className="qv-qty-num">{qty}</span>
              <button className="qv-qty-btn" onClick={() => setQty(q => Math.min(10, q + 1))}>+</button>
            </div>
          </div>

          {/* Actions */}
          <div className="qv-actions">
            <button
              className={`qv-add-btn${isAdded ? " added" : ""}`}
              onClick={() => { for(let i=0;i<qty;i++) onAddToCart(product); }}
            >
              {isAdded ? (
                <><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> Added to Cart</>
              ) : (
                <><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg> Add to Cart — ${(product.price * qty).toFixed(2)}</>
              )}
            </button>
            <button
              className={`qv-wish-btn${isWishlisted ? " on" : ""}`}
              onClick={() => onWishlist(product.id, product.name)}
              title={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill={isWishlisted?"currentColor":"none"} stroke="currentColor" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>

          {/* Delivery note */}
          <div className="qv-delivery">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5">
              <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
              <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
            <span>Order before 2pm for <strong>same-day dispatch</strong>. Free delivery on orders over $75.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── MAIN APP ──────────────────────────────────────────────────────────────── */
export default function App() {
  const [loaded,      setLoaded]      = useState(false);
  const [activeNav,   setActiveNav]   = useState("home");
  const [navScrolled, setNavScrolled] = useState(false);
  const [activeCat,   setActiveCat]   = useState("all");
  const [mobileNav,   setMobileNav]   = useState(false);
  const [wishlist,    setWishlist]    = useState([]);
  const [cart,        setCart]        = useState([]);
  const [cartOpen,    setCartOpen]    = useState(false);
  const [addedMap,    setAddedMap]    = useState({});
  const [modal,       setModal]       = useState(null);
  const [quickView,   setQuickView]   = useState(null);
  const [nlDone,      setNlDone]      = useState(false);
  const [nlEmail,     setNlEmail]     = useState("");
  const [formData,    setFormData]    = useState({ name:"", email:"", subject:"", message:"" });
  const { toasts, push } = useToast();

  /* Lock body scroll when mobile nav or cart is open */
  useEffect(() => {
    if (mobileNav || cartOpen || quickView) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileNav, cartOpen, quickView]);

  /* Active nav on scroll */
  useEffect(() => {
    const onScroll = () => {
      setNavScrolled(window.scrollY > 40);
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id);
        if (el) { const r = el.getBoundingClientRect(); if (r.top <= 100 && r.bottom > 100) { setActiveNav(id); break; } }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll reveal */
  useEffect(() => {
    if (!loaded) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("vis"); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".rv").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [loaded]);

  const cartCount    = cart.reduce((s, x) => s + x.qty, 0);
  const cartSubtotal = cart.reduce((s, x) => s + x.price * x.qty, 0);

  const addToCart = useCallback((product) => {
    setCart(c => {
      const ex = c.find(x => x.id === product.id);
      if (ex) return c.map(x => x.id === product.id ? { ...x, qty: x.qty + 1 } : x);
      return [...c, { ...product, qty: 1 }];
    });
    setAddedMap(m => ({ ...m, [product.id]: true }));
    setTimeout(() => setAddedMap(m => { const n = { ...m }; delete n[product.id]; return n; }), 1600);
    push(`"${product.name}" added to cart`);
  }, [push]);

  const toggleWish = useCallback((id, name) => {
    setWishlist(w => {
      const has = w.includes(id);
      push(has ? "Removed from wishlist" : `"${name}" saved to wishlist`);
      return has ? w.filter(x => x !== id) : [...w, id];
    });
  }, [push]);

  const filtered = activeCat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeCat);

  if (!loaded) return (<><G/><Cursor/><Loading onDone={() => setLoaded(true)}/></>);

  return (
    <>
      <G/>
      <Cursor/>

      {/* ── Drawer Overlay ── */}
      <div className={`drawer-overlay${cartOpen ? " on" : ""}`} onClick={() => setCartOpen(false)}/>

      {/* ── Cart Drawer ── */}
      <div className={`cart-drawer${cartOpen ? " on" : ""}`}>
        <div className="drawer-head">
          <div className="drawer-title">Your Selection ({cartCount})</div>
          <button className="close-btn" onClick={() => setCartOpen(false)}>×</button>
        </div>
        <div className="drawer-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div style={{width:60,height:60,margin:"0 auto 1.5rem",color:"var(--sand3)",opacity:.5}}><IconCart/></div>
              <div className="empty-msg">Your cart is empty</div>
              <div className="empty-sub">Browse our curated collections to find the perfect gift.</div>
              <button className="btn-gold" style={{marginTop:"1.5rem"}} onClick={()=>{setCartOpen(false);goto("collections");}}>Browse Gifts</button>
            </div>
          ) : cart.map(item => (
            <div key={item.id} className="cart-item">
              <Img className="cart-item-img" src={item.img} alt={item.name} fallback={FALLBACKS.gift}/>
              <div className="ci-info">
                <div className="ci-brand">{item.brand}</div>
                <div className="ci-name">{item.name}</div>
                <div className="ci-price">${(item.price * item.qty).toFixed(2)}</div>
                <div className="ci-qty">
                  <button className="qty-btn" onClick={()=>setCart(c=>c.map(x=>x.id===item.id?{...x,qty:Math.max(1,x.qty-1)}:x))}>−</button>
                  <span className="qty-n">{item.qty}</span>
                  <button className="qty-btn" onClick={()=>setCart(c=>c.map(x=>x.id===item.id?{...x,qty:x.qty+1}:x))}>+</button>
                </div>
                <button className="ci-remove" onClick={()=>{setCart(c=>c.filter(x=>x.id!==item.id));push("Item removed");}}>Remove</button>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="totals">
              <div className="total-row"><span>Subtotal</span><span>${cartSubtotal.toFixed(2)}</span></div>
              <div className="total-row"><span>Gift wrapping</span><span style={{color:"var(--gold3)"}}>Complimentary</span></div>
              <div className="total-row"><span>Shipping</span><span style={{color:"var(--gold3)"}}>Free</span></div>
              <div className="total-row" style={{marginTop:".5rem",paddingTop:".7rem",borderTop:"1px solid var(--sand3)"}}>
                <span style={{fontWeight:600}}>Total</span>
                <span className="total-grand">${cartSubtotal.toFixed(2)}</span>
              </div>
            </div>
            <button className="checkout-btn" onClick={()=>{setCartOpen(false);setModal("checkout");}}>Proceed to Checkout</button>
            <button className="btn-outline" style={{width:"100%",marginTop:".75rem"}} onClick={()=>{setCart([]);push("Cart cleared");}}>Clear Cart</button>
          </div>
        )}
      </div>

      {/* ── Modals ── */}
      {modal && (
        <div className="modal-wrap" onClick={e=>{if(e.target===e.currentTarget) setModal(null);}}>
          <div className="modal-box">
            <button className="modal-close" onClick={()=>setModal(null)}>×</button>

            {modal === "login" && (<>
              <div className="modal-eyebrow">Welcome Back</div>
              <div className="modal-title">Sign in to GiftCraft</div>
              <div className="modal-body-text">Access your wishlist, order history and member-exclusive offers.</div>
              <div className="modal-form">
                <input className="m-input" type="email" placeholder="Email address"/>
                <input className="m-input" type="password" placeholder="Password"/>
                <button className="m-btn" onClick={()=>{setModal(null);push("Welcome back!");}}>Sign In</button>
                <div className="m-alt">Don't have an account? <span onClick={()=>push("Registration coming soon")}>Create one</span></div>
              </div>
            </>)}

            {modal === "checkout" && (<>
              <div className="modal-eyebrow">Secure Checkout</div>
              <div className="modal-title">Complete Your Order</div>
              <div className="modal-form">
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
                  <input className="m-input" placeholder="First name"/>
                  <input className="m-input" placeholder="Last name"/>
                </div>
                <input className="m-input" type="email" placeholder="Email address"/>
                <input className="m-input" placeholder="Shipping address"/>
                <input className="m-input" placeholder="Card number"/>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
                  <input className="m-input" placeholder="MM / YY"/>
                  <input className="m-input" placeholder="CVV"/>
                </div>
                <div style={{background:"var(--sand)",padding:".85rem 1rem",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:".85rem"}}>
                  <span>Order total</span>
                  <strong style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.2rem"}}>${cartSubtotal.toFixed(2)}</strong>
                </div>
                <button className="m-btn" onClick={()=>{setCart([]);setModal("success");}}>Place Order</button>
              </div>
            </>)}

            {modal === "success" && (
              <div style={{textAlign:"center",padding:"1rem 0"}}>
                <div style={{width:60,height:60,borderRadius:"50%",background:"var(--sand)",margin:"0 auto 1.8rem",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--gold3)"}}>
                  <IconCheck/>
                </div>
                <div className="modal-eyebrow" style={{textAlign:"center"}}>Order Confirmed</div>
                <div className="modal-title" style={{textAlign:"center"}}>Thank You</div>
                <div className="modal-body-text" style={{textAlign:"center"}}>Your gifts are being carefully wrapped and prepared. A confirmation has been sent to your email.</div>
                <button className="m-btn" onClick={()=>setModal(null)}>Continue Shopping</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── HEADER / NAV ── */}
      <header className={navScrolled ? "scrolled" : ""}>
        <div className="logo" onClick={()=>goto("home")}>Gift<em>Craft</em></div>

        <ul className="nav-links">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a className={activeNav === id ? "active" : ""} onClick={()=>goto(id)}>{label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <button className="nav-icon-btn" title="Search" onClick={()=>push("Search is coming soon")}>
            <IconSearch/>
          </button>
          <button className="nav-icon-btn" title="Wishlist" onClick={()=>push(wishlist.length?`${wishlist.length} saved item(s)`:"Your wishlist is empty")}>
            <IconHeart filled={wishlist.length > 0}/>
            {wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
          </button>
          <button className="nav-icon-btn" title="Cart" onClick={()=>setCartOpen(true)}>
            <IconCart/>
            {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
          </button>
          <button className="nav-cta" onClick={()=>setModal("login")}>Sign In</button>
          <button className={`hamburger${mobileNav?" open":""}`} onClick={()=>setMobileNav(v=>!v)} aria-label="Menu">
            <span/><span/><span/>
          </button>
        </div>
      </header>

      {/* ── MOBILE NAV ── */}
      <nav className={`mobile-nav${mobileNav?" open":""}`}>
        {NAV_LINKS.map(({ id, label }) => (
          <a key={id} onClick={()=>{ goto(id); setMobileNav(false); }}>{label}</a>
        ))}
        <div className="mobile-nav-actions">
          <button className="btn-gold" onClick={()=>{ setModal("login"); setMobileNav(false); }}>Sign In</button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="home">
        <div className="hero-left">
          <Img src="https://images.pexels.com/photos/6913069/pexels-photo-6913069.jpeg?auto=compress&cs=tinysrgb&w=1400" alt="Luxury gift wrapping" fallback={FALLBACKS.wrap}/>
          <div className="hero-overlay"/>
          <div className="hero-left-content">
            <div className="hero-eyebrow">Curated Luxury Gifts</div>
            <h1 className="hero-title">
              Give Something<br/>They Will<br/><em>Never Forget</em>
            </h1>
            <p className="hero-body">From artisan candles to bespoke hampers — every gift in our collection is chosen with intention, wrapped with care, and delivered with love.</p>
            <div style={{display:"flex",gap:"1rem",flexWrap:"wrap"}}>
              <button className="btn-gold" onClick={()=>goto("collections")}>Explore Gifts</button>
              <button className="btn-outline-light" onClick={()=>goto("shop")}>Browse Categories</button>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-right-panel">
            <Img src="https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=700" alt="Luxury gift box" fallback={FALLBACKS.gift}/>
            <div className="hero-panel-label">Luxury Hampers</div>
          </div>
          <div className="hero-right-panel">
            <Img src="https://images.pexels.com/photos/65882/chocolate-dark-coffee-confiserie-65882.jpeg?auto=compress&cs=tinysrgb&w=700" alt="Artisan chocolates" fallback={FALLBACKS.choc}/>
            <div className="hero-panel-label">Gourmet Selection</div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {["Free Gift Wrapping","Same-Day Dispatch","Premium Packaging","Personalised Notes","Worldwide Shipping","Satisfaction Guaranteed","Free Gift Wrapping","Same-Day Dispatch","Premium Packaging","Personalised Notes","Worldwide Shipping","Satisfaction Guaranteed"].map((t,i)=>(
            <s key={i}>{t}</s>
          ))}
        </div>
      </div>

      {/* ── FEATURE STRIP ── */}
      <div className="feature-strip">
        {[
          { Icon: IconTruck,  title:"Free Shipping",   desc:"On all orders over $75. Express delivery available." },
          { Icon: IconGift,   title:"Gift Wrapping",   desc:"Complimentary signature wrapping on every order." },
          { Icon: IconPen,    title:"Personal Notes",  desc:"Add a handwritten message at checkout." },
          { Icon: IconReturn, title:"Easy Returns",    desc:"30-day hassle-free returns on all products." },
        ].map(({ Icon, title, desc }) => (
          <div key={title} className="feature-item">
            <Icon/>
            <div className="feature-title">{title}</div>
            <div className="feature-desc">{desc}</div>
          </div>
        ))}
      </div>

      {/* ── SHOP: CATEGORIES ── */}
      <section id="shop">
        <div className="container section-pad">
          <div className="rv">
            <div className="eyebrow">Our Collections</div>
            <h2 className="section-heading">Shop by Occasion</h2>
          </div>
          <div className="cats-grid">
            {CATEGORIES.map((c, i) => (
              <div key={c.id} className={`cat-card rv${activeCat===c.id?" active":""}`} style={{transitionDelay:i*.08+"s"}}
                onClick={()=>{ setActiveCat(c.id); goto("collections"); }}>
                <Img src={c.img} alt={c.label} fallback={FALLBACKS.gift}/>
                <div className="cat-overlay">
                  <div className="cat-name">{c.label}</div>
                  <div className="cat-count">{c.count}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COLLECTIONS: PRODUCTS ── */}
      <section id="collections">
        <div className="container section-pad">
          <div className="products-header rv">
            <div>
              <div className="eyebrow">Handpicked for You</div>
              <h2 className="section-heading">Featured Gifts</h2>
            </div>
            <div className="filter-pills">
              {CATEGORIES.map(c => (
                <button key={c.id} className={`pill${activeCat===c.id?" active":""}`} onClick={()=>setActiveCat(c.id)}>{c.label}</button>
              ))}
            </div>
          </div>

          <div className="products-grid">
            {filtered.map((p, i) => (
              <div key={p.id} className="product-card rv" style={{transitionDelay:i*.07+"s"}}>
                <div className="product-img-wrap">
                  <Img src={p.img} alt={p.name} fallback={FALLBACKS.gift}/>
                  <div className="product-badge-wrap">
                    {p.badge==="sale"       && <span className="badge badge-sale">Sale</span>}
                    {p.badge==="new"        && <span className="badge badge-new">New</span>}
                    {p.badge==="limited"    && <span className="badge badge-limited">Limited</span>}
                    {p.badge==="bestseller" && <span className="badge badge-new">Best Seller</span>}
                  </div>
                  <div className="product-actions">
                    <button className={`p-action-btn${wishlist.includes(p.id)?" on":""}`} title="Save to wishlist"
                      onClick={()=>toggleWish(p.id,p.name)}>
                      <IconHeart filled={wishlist.includes(p.id)}/>
                    </button>
                    <button className="p-action-btn" title="Quick view" onClick={e=>{e.stopPropagation();setQuickView(p);}}>
                      <IconEye/>
                    </button>
                  </div>
                </div>
                <div className="product-body">
                  <div className="product-brand">{p.brand}</div>
                  <div className="product-name">{p.name}</div>
                  <div className="product-desc">{p.desc}</div>
                  <div className="product-footer">
                    <div className="price-wrap">
                      {p.old && <span className="price-old">${p.old}</span>}
                      <span className="price">${p.price}</span>
                    </div>
                    <button className={`add-btn${addedMap[p.id]?" added":""}`} onClick={()=>addToCart(p)}>
                      {addedMap[p.id] ? "Added" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{textAlign:"center",marginTop:"3.5rem"}}>
            <button className="btn-outline" onClick={()=>push("Loading more gifts…")}>Load More Gifts</button>
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ── */}
      <div className="banner-full rv">
        <Img src="https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=1800" alt="Anniversary collection" fallback={FALLBACKS.gift}/>
        <div className="banner-overlay"/>
        <div className="banner-content">
          <div className="banner-eyebrow">Limited Collection</div>
          <h2 className="banner-title">Gifts for the People Who Mean Everything</h2>
          <p className="banner-body">Our Anniversary Collection features rare fragrances, bespoke jewellery and hand-crafted keepsakes — curated for life's most meaningful moments.</p>
          <div style={{display:"flex",gap:"1rem",flexWrap:"wrap"}}>
            <button className="btn-gold" onClick={()=>goto("collections")}>Shop the Collection</button>
            <button className="btn-outline-light" onClick={()=>goto("about")}>Our Story</button>
          </div>
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about">
        <div className="about-img">
          <Img src="https://images.pexels.com/photos/6913069/pexels-photo-6913069.jpeg?auto=compress&cs=tinysrgb&w=1000" alt="Gift wrapping craft" fallback={FALLBACKS.wrap}/>
          <div className="about-img-accent">
            <Img src="https://images.pexels.com/photos/6913069/pexels-photo-6913069.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Gift detail" fallback={FALLBACKS.wrap}/>
          </div>
        </div>
        <div className="about-content">
          <div className="about-eyebrow rv">Our Story</div>
          <h2 className="about-title rv">Crafted with <em>Purpose</em>,<br/>Sent with <em>Love</em></h2>
          <p className="about-body rv">GiftCraft was born from a simple conviction: that a thoughtfully chosen gift has the power to strengthen relationships and create lasting memories. Since 2018, we have curated only the finest artisan products from around the world — from Parisian confiseries to Japanese ceramic studios.</p>
          <div className="about-stats rv">
            {[["50,000+","Gifts Delivered"],["98%","Satisfaction Rate"],["120+","Artisan Partners"],["4.9 / 5","Average Rating"]].map(([n,l])=>(
              <div key={l}><span className="stat-num">{n}</span><div className="stat-label">{l}</div></div>
            ))}
          </div>
          <button className="btn-outline-light rv" onClick={()=>push("Our full story is coming soon")}>Read Our Story</button>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials">
        <div className="container section-pad">
          <div style={{textAlign:"center"}} className="rv">
            <div className="eyebrow">Client Stories</div>
            <h2 className="section-heading">What Our Customers Say</h2>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t,i)=>(
              <div key={i} className="tcard rv" style={{transitionDelay:i*.1+"s"}}>
                <div className="tcard-quote">"</div>
                <Stars n={t.stars}/>
                <p className="tcard-text">{t.text}</p>
                <div className="tcard-author">
                  <div className="author-img"><Img src={t.img} alt={t.name} fallback={FALLBACKS.person1}/></div>
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-info">{t.info}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG ── */}
      <section id="blog">
        <div className="container section-pad">
          <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:"3.5rem"}} className="rv">
            <div>
              <div className="eyebrow">The GiftCraft Journal</div>
              <h2 className="section-heading">Ideas & Inspiration</h2>
            </div>
            <button className="btn-outline" onClick={()=>push("Journal coming soon")}>View All Articles</button>
          </div>
          <div className="blog-grid">
            {BLOGS.map((b,i)=>(
              <div key={i} className="blog-card rv" style={{transitionDelay:i*.1+"s"}} onClick={()=>push(`Opening: ${b.title}`)}>
                <div className="blog-img"><Img src={b.img} alt={b.title} fallback={FALLBACKS.gift}/></div>
                <div className="blog-cat">{b.cat}</div>
                <div className="blog-title">{b.title}</div>
                <div className="blog-meta">{b.date}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact">
        <div className="container section-pad">
          <div className="contact-grid">
            <div>
              <div className="about-eyebrow rv">Get In Touch</div>
              <h2 className="contact-title rv">We're Here to Help You Find the <em>Perfect Gift</em></h2>
              <p className="contact-body rv">Whether you're planning a corporate event, a special occasion, or simply looking for inspiration — our gifting experts are ready to assist you.</p>
              <div className="contact-info rv">
                {[
                  ["Address", "GiftCraft House, 12 Bloom Street, London W1B 3AA"],
                  ["Phone",   "+44 20 7946 0321 · Monday–Friday, 9am–6pm"],
                  ["Email",   "hello@giftcraft.co"],
                  ["Dispatch","Same-day dispatch on orders placed before 2pm"],
                ].map(([label,text])=>(
                  <div key={label} className="contact-info-row">
                    <span className="contact-info-label">{label}</span>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rv">
              <form className="contact-form" onSubmit={e=>{e.preventDefault();push("Message sent! We'll reply within 24 hours.");setFormData({name:"",email:"",subject:"",message:""});}}>
                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label">Full Name</label>
                    <input className="form-input" value={formData.name} onChange={e=>setFormData(f=>({...f,name:e.target.value}))} placeholder="Your name" required/>
                  </div>
                  <div className="form-field">
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" value={formData.email} onChange={e=>setFormData(f=>({...f,email:e.target.value}))} placeholder="Your email" required/>
                  </div>
                </div>
                <div className="form-field">
                  <label className="form-label">Subject</label>
                  <input className="form-input" value={formData.subject} onChange={e=>setFormData(f=>({...f,subject:e.target.value}))} placeholder="How can we help?"/>
                </div>
                <div className="form-field">
                  <label className="form-label">Message</label>
                  <textarea className="form-input" rows={5} value={formData.message} onChange={e=>setFormData(f=>({...f,message:e.target.value}))} placeholder="Tell us about your gifting needs…" required/>
                </div>
                <button type="submit" className="btn-gold" style={{width:"100%",padding:"1rem"}}>Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <div className="newsletter">
        <div className="rv">
          <div className="eyebrow" style={{color:"var(--ink3)",justifyContent:"center",display:"flex",marginBottom:".75rem"}}>Stay Inspired</div>
          <div className="nl-title">Exclusive Offers for Our Community</div>
          <div className="nl-sub">Join over 25,000 gift enthusiasts. Get early access to new collections and 10% off your first order.</div>
          {nlDone ? (
            <div style={{background:"rgba(15,13,10,.1)",padding:"1rem 2rem",maxWidth:440,margin:"0 auto",textAlign:"center",fontWeight:500,fontSize:".88rem"}}>
              Thank you! Your 10% discount code is on its way to your inbox.
            </div>
          ) : (
            <div className="nl-form">
              <input className="nl-input" type="email" placeholder="Enter your email address" value={nlEmail} onChange={e=>setNlEmail(e.target.value)}
                onKeyDown={e=>{ if(e.key==="Enter"&&nlEmail){setNlDone(true);push("Welcome to the GiftCraft community!");} }}/>
              <button className="nl-btn" onClick={()=>{ if(nlEmail){setNlDone(true);push("Welcome to the GiftCraft community!");}else push("Please enter a valid email address."); }}>Subscribe</button>
            </div>
          )}
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer>
        <div className="footer-top">
          <div>
            <div className="footer-logo">Gift<em>Craft</em></div>
            <p className="footer-desc">Curating life's finest gifts since 2018. Every package is a promise — of quality, care, and the joy of giving.</p>
            <div className="footer-socials">
              {[["IG","Instagram"],["FB","Facebook"],["TW","Twitter"],["LI","LinkedIn"],["PT","Pinterest"]].map(([s,n])=>(
                <div key={s} className="social-link" title={n} onClick={()=>push(`Opening ${n}…`)}>{s}</div>
              ))}
            </div>
          </div>
          {[
            { title:"Shop",    links:["New Arrivals","Best Sellers","Luxury Gifts","Gifts Under $75","Gift Sets","Corporate Gifting"] },
            { title:"Help",    links:["Shipping & Delivery","Returns Policy","Track Your Order","Gift Cards","FAQ","Contact Us"] },
            { title:"Company", links:["About GiftCraft","The Journal","Sustainability","Press & Media","Careers","Affiliate Programme"] },
          ].map(col=>(
            <div key={col.title}>
              <div className="footer-col-title">{col.title}</div>
              <ul className="footer-col-links">
                {col.links.map(l=><li key={l}><a onClick={()=>push(`Opening ${l}…`)}>{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">© 2025 GiftCraft Ltd. All rights reserved. Registered in England & Wales.</div>
          <div className="footer-legal">
            <a onClick={()=>push("Privacy Policy")}>Privacy Policy</a>
            <a onClick={()=>push("Terms of Service")}>Terms of Service</a>
            <a onClick={()=>push("Cookie Settings")}>Cookies</a>
          </div>
        </div>
      </footer>

      {/* ── Quick View ── */}
      {quickView && (
        <QuickView
          product={quickView}
          onClose={()=>setQuickView(null)}
          onAddToCart={addToCart}
          onWishlist={toggleWish}
          isWishlisted={wishlist.includes(quickView.id)}
          isAdded={!!addedMap[quickView.id]}
        />
      )}

      <Toasts toasts={toasts}/>
    </>
  );
}