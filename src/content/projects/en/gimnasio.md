---
title: "Corpo Gym — Gym management system"
summary: "Full-stack web application for gym management: members, memberships, payments, workout routines with PDF export, analytics and group classes."
category: systems-automation
status: publicado
tech: ['Python', 'Flask', 'PostgreSQL', 'WeasyPrint', 'JavaScript']
gallery:
  - src: '/projects/gimnasio/inicio.webp'
    alt: 'Public landing page of the system: "Tu Gimnasio — Centro de Entrenamiento Corporal" with a sign-in button.'
    caption: 'Public landing page'
  - src: '/projects/gimnasio/dashboard.webp'
    alt: 'Admin dashboard: new members this month, routines finished and awaiting reassignment, and upcoming classes.'
    caption: 'Admin dashboard'
  - src: '/projects/gimnasio/miembros.webp'
    alt: 'Members back office with a management table and per-member actions.'
    caption: 'Members back office'
  - src: '/projects/gimnasio/analitica.webp'
    alt: 'Analytics view with charts about the business evolution.'
    caption: 'Analytics'
  - src: '/projects/gimnasio/pagos.webp'
    alt: 'Payments and due-date management with filters and statuses.'
    caption: 'Payments'
  - src: '/projects/gimnasio/login.webp'
    alt: 'Sign-in screen of the system with email and password fields.'
    caption: 'Role-based access: administration and members'
problema: "A gym was managing members, due dates and workout routines on spreadsheets and paper: no payment traceability, no tracking of routine progress, and repeated manual admin work."
enfoque: "Full-stack application with administration and member roles, an authenticated portal for each member and a complete back office: CRUD for members, plans, payments and trainers; a routine template builder by weeks and days; PDF export in three variants; a dashboard with business metrics; and scheduled tasks for reminders."
featured: true
order: 1
---

A web application for gym management, built end to end and deployed on a
self-hosted server, where it is in use.

## What it solves

- **Own authentication** with `admin` and `member` roles. When a member’s
  email is loaded, the system sends credentials by email (temporary password)
  and forces a change on first sign-in.
- **Back office** with a sidebar and icons for administration: members,
  plans, payments and trainers (full CRUD).
- **Admin dashboard**: new members this month, members without a routine,
  finished routines awaiting reassignment (with a bell notification),
  birthdays and upcoming group classes.
- **Exercise dictionary**, extendable by the administration.
- **Routine template builder** with N configurable days and weeks 1–4. Each
  routine is assigned to a member from their profile, cloning the template
  and preloading week 1.
- **Routine states**: `assigned` → `in_progress` → `complete`. The member
  completes the weeks from their portal; when done, administration gets the
  notice to assign a new one.
- **PDF export** (WeasyPrint) in three variants: the member’s copy, the full
  administration copy and a blank sheet to fill in by hand.
- **Group classes** selectable by members.
- **Tabata timer** for members (pure JavaScript, with beeps via WebAudio).
- **Due-date reminder** on the 10th of each month (idempotent task).

## Notes

The system is deployed and running on a self-hosted server; there is no
public URL because usage is internal to the gym. The screenshots correspond
to a test instance with fictitious data.
