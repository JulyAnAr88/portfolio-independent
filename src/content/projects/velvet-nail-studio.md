---
title: VELVET — Nail Studio
summary: "Sitio estático para un nail studio con calculadora de presupuestos configurable: los precios y el contacto se editan en archivos JSON sin tocar código."
category: Sistemas y automatización
status: en-desarrollo
tech: ['HTML', 'CSS', 'JavaScript', 'JSON']
links:
  - label: Repositorio
    url: https://github.com/JulyAnAr88/nails-ro
problema: Un negocio de cuidado y diseño de uñas necesitaba mostrar sus servicios y permitir que cada clienta arme su propio presupuesto, sin depender de plataformas pagas ni de editar código para cada cambio de precio.
enfoque: Sitio web estático de una sola página con una calculadora de precios que combina técnicas, decoraciones y retiros. Toda la información de negocio (precios, contacto, galería) vive en archivos JSON pensados para ser editados sin conocimientos técnicos.
featured: false
order: 3
---

Sitio web estático para **VELVET**, una marca de cuidado, diseño y
embellecimiento de uñas. Incluye una **calculadora de precios** que permite a
las clientas armar su propio presupuesto combinando técnicas, decoraciones y
retiros de esmalte.

Los datos del negocio están separados del código:

- `precios.json` — técnicas, decoraciones y retiros, con formato argentino de
  moneda.
- `config.json` — marca, WhatsApp, Instagram, ubicación y horarios.
- `galeria.json` — categorías y fotos de la galería.

> Estado actual: proyecto **en desarrollo**. Quedan pendientes de completar la
> sección de promociones, las políticas y el reemplazo de las imágenes
> provisionales por fotografías reales, según lo documentado en el repositorio.
