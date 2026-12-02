---
title: "Corpo Gym — Sistema de gestión para gimnasios"
summary: "Aplicación web full-stack para la gestión de un gimnasio: socios, membresías, pagos, rutinas con exportación a PDF, analítica y actividades grupales."
category: systems-automation
status: publicado
tech: ['Python', 'Flask', 'PostgreSQL', 'WeasyPrint', 'JavaScript']
gallery:
  - src: '/projects/gimnasio/inicio.webp'
    alt: 'Landing pública del sistema: "Tu Gimnasio — Centro de Entrenamiento Corporal" con botón para ingresar.'
    caption: 'Landing pública'
  - src: '/projects/gimnasio/dashboard.webp'
    alt: 'Dashboard de administración: métricas de socios nuevos del mes, rutinas terminadas por reasignar y próximas clases.'
    caption: 'Panel de administración'
  - src: '/projects/gimnasio/miembros.webp'
    alt: 'Backoffice de socios con tabla de gestión y acciones por socio.'
    caption: 'Backoffice de socios'
  - src: '/projects/gimnasio/analitica.webp'
    alt: 'Vista de analítica con gráficos sobre la evolución del negocio.'
    caption: 'Analítica'
  - src: '/projects/gimnasio/pagos.webp'
    alt: 'Gestión de pagos y vencimientos con filtros y estados.'
    caption: 'Pagos'
  - src: '/projects/gimnasio/login.webp'
    alt: 'Pantalla de inicio de sesión del sistema con campos de email y contraseña.'
    caption: 'Acceso con roles: administración y socios'
problema: "Un gimnasio gestionaba socios, vencimientos y rutinas en planillas y papel: sin trazabilidad de pagos, sin seguimiento del estado de las rutinas y con trabajo administrativo repetido a mano."
enfoque: "Aplicación full-stack con roles de administración y socios, portal autenticado para cada socio y backoffice completo: CRUD de socios, planes, pagos y entrenadores; constructor de plantillas de rutinas por semanas y días; exportación a PDF en tres variantes; dashboard con métricas del negocio; y tareas programadas para recordatorios."
featured: true
order: 1
---

Aplicación web para la gestión de un gimnasio, desarrollada de punta a punta
y desplegada en un servidor propio, donde está en uso.

## Qué resuelve

- **Autenticación propia** con roles `admin` y `usuario`. Al cargar el email
  de un socio, el sistema envía credenciales por correo (contraseña
  temporal) y fuerza el cambio en el primer ingreso.
- **Backoffice** con barra lateral e íconos para administración: socios,
  planes, pagos y entrenadores (CRUD completo).
- **Dashboard admin**: socios nuevos del mes, socios sin rutina, rutinas
  terminadas por reasignar (con aviso en la campana), cumpleaños y próximas
  clases grupales.
- **Diccionario de ejercicios** ampliable por la administración.
- **Constructor de plantillas de rutinas** con N días configurables y
  semanas 1–4. Cada rutina se asigna a un socio desde su ficha, clonando la
  plantilla y precargando la semana 1.
- **Estados de rutina**: `asignada` → `en_proceso` → `completa`. El socio
  completa las semanas desde su portal; al terminar, la administración recibe
  el aviso para asignar una nueva.
- **Exportación PDF** (WeasyPrint) en tres variantes: copia del socio, copia
  completa para administración y planilla en blanco para completar a mano.
- **Actividades grupales** elegibles por el socio.
- **Reloj Tabata** para el socio (JavaScript puro, con beeps vía WebAudio).
- **Recordatorio de vencimiento** el día 10 de cada mes (tarea idempotente).

## Notas

El sistema está desplegado y corriendo en un servidor propio; no existe URL
pública porque el uso es interno del gimnasio. Las capturas corresponden a
una instancia de prueba con datos ficticios.
