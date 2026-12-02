---
title: VELVET — Nail Studio
summary: "Static site for a nail studio with a configurable quote calculator: prices and contact details are edited in JSON files, no code required."
category: systems-automation
status: publicado
tech: ['HTML', 'CSS', 'JavaScript', 'JSON']
links:
  - label: Repository
    url: https://github.com/JulyAnAr88/nails-ro
galleryLayout: full-left
gallery:
  - src: '/projects/velvet/completa.webp'
    alt: 'Full page of the VELVET Nail Studio website.'
    caption: 'Full page'
  - src: '/projects/velvet/inicio.webp'
    alt: 'Landing of VELVET Nail Studio: star logo, the tagline “Your nails, your style.” and booking actions.'
    caption: 'Landing'
  - src: '/projects/velvet/servicios.webp'
    alt: 'Nail services list with prices in Argentine format.'
    caption: 'Services'
  - src: '/projects/velvet/calculadora.webp'
    alt: 'Budget calculator: techniques, decorations and removals selectable by the client.'
    caption: 'Budget calculator'
problema: A nail care and design business needed to showcase its services and let each client build her own budget, without relying on paid platforms or editing code for every price change.
enfoque: Static single-page website with a price calculator combining techniques, decorations and removals. All business information (prices, contact, gallery) lives in JSON files designed to be edited without technical knowledge.
featured: false
order: 4
---

Static website for **VELVET**, a nail care, design and beautification brand —
published at velvetnails.com.ar. It includes a **price calculator** that lets
clients build their own budget combining techniques, decorations and polish
removal.

Business data is separated from the code:

- `precios.json` — techniques, decorations and removals, with Argentine
  currency formatting.
- `config.json` — brand, WhatsApp, Instagram, location and opening hours.
- `galeria.json` — gallery categories and photos.

> Current status: project **in development**. Still pending: the promotions
> section and the policies, as documented in the repository.
