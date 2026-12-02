---
title: VELVET — Nail Studio
summary: "Sitio estático para un nail studio con calculadora de presupuestos configurable: los precios y el contacto se editan en archivos JSON sin tocar código."
category: systems-automation
status: publicado
tech: ['HTML', 'CSS', 'JavaScript', 'JSON']
links:
  - label: Repositorio
    url: https://github.com/JulyAnAr88/nails-ro
galleryLayout: full-left
gallery:
  - src: '/projects/velvet/completa.webp'
    alt: 'Página completa del sitio de VELVET Nail Studio.'
    caption: 'Página completa'
  - src: '/projects/velvet/inicio.webp'
    alt: 'Landing de VELVET Nail Studio: logotipo con estrellas, lema "Your nails, your style." y accesos a reservas.'
    caption: 'Landing'
  - src: '/projects/velvet/servicios.webp'
    alt: 'Listado de servicios de uñas con precios en formato argentino.'
    caption: 'Servicios'
  - src: '/projects/velvet/calculadora.webp'
    alt: 'Calculadora de presupuestos: técnicas, decoraciones y retiros elegibles por la clienta.'
    caption: 'Calculadora de presupuestos'
problema: Un negocio de cuidado y diseño de uñas necesitaba mostrar sus servicios y permitir que cada clienta arme su propio presupuesto, sin depender de plataformas pagas ni de editar código para cada cambio de precio.
enfoque: Sitio web estático de una sola página con una calculadora de precios que combina técnicas, decoraciones y retiros. Toda la información de negocio (precios, contacto, galería) vive en archivos JSON pensados para ser editados sin conocimientos técnicos.
featured: false
order: 4
---

Sitio web estático para **VELVET**, una marca de cuidado, diseño y
embellecimiento de uñas — publicado en velvetnails.com.ar. Incluye una
**calculadora de precios** que permite a las clientas armar su propio
presupuesto combinando técnicas, decoraciones y retiros de esmalte.

Los datos del negocio están separados del código:

- `precios.json` — técnicas, decoraciones y retiros, con formato argentino de
  moneda.
- `config.json` — marca, WhatsApp, Instagram, ubicación y horarios.
- `galeria.json` — categorías y fotos de la galería.

> Estado actual: proyecto **en desarrollo**. Quedan pendientes de completar la
> sección de promociones y las políticas, según lo documentado en el
> repositorio.
