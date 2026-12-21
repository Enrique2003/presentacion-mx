---
title: "Finanzas MX, semana 1: la IA se equivocó dos veces (y fue lo más valioso)"
description: "Integración con Banxico, pruebas con PostgreSQL real y una regla para trabajar con IA sin perder el control."
date: 2026-12-21
type: nota
readingTime: "4 min"
project:
  name: "Finanzas MX"
  description: "Cuánto rinde realmente tu dinero en México, con datos oficiales de Banxico."
  status: "En desarrollo · Semana 1"
  stack: ["Spring Boot 4", "PostgreSQL", "Flyway", "Testcontainers"]
  repo: "https://github.com/Enrique2003/finanzas-mx-backend"
---

La semana pasada le pedí a una IA que me ayudara a construir un producto real. Se equivocó dos veces. Y eso fue lo más valioso de la semana.

Sigo construyendo en público **Finanzas MX**, una plataforma para entender cuánto rinde realmente tu dinero en México con datos oficiales de Banxico.

## Lo que avanzó

- **Integración con la API de Banxico** usando los nuevos HTTP Service Clients de Spring Boot 4: una interfaz Java y Spring hace el resto.
- **Esquema versionado con Flyway** y pruebas contra PostgreSQL real con Testcontainers, sin mocks de base de datos.
- **Arquitectura hexagonal ligera** en un monolito modular, documentada en ADRs desde el día 1.

## Lo que me enseñaron los datos

Al consultar la subasta de CETES vi que el de 364 días tenía otra fecha que los demás: no se subasta todas las semanas. Ese detalle cambió el diseño de la tabla. Por eso primero valido con datos reales y después modelo.

Subasta de CETES del 17/12/2026 · Fuente: Banxico

| Plazo | Tasa | Nota |
| --- | ---: | --- |
| 28 días | 6.21% | |
| 91 días | 6.47% | |
| 182 días | 6.64% | |
| 364 días | 6.88% | Subasta del 10/12 |

## Trabajar con IA: mi regla

Trabajo con Claude Code como copiloto, y en dos ocasiones propuso algo incorrecto: un comando que extrajo mal los archivos y una configuración de pruebas que habría ocultado otra. Lo detectamos porque establecí una regla:

> Antes de cada cambio, la IA me muestra cómo está, qué va a hacer, dónde y cómo va a quedar, y espera mi confirmación.

La IA acelera mucho. El criterio sigue siendo tuyo.

## Siguiente paso

La carga automática diaria de las tasas.

¿Cómo trabajas tú con IA en tus proyectos: le das carta blanca o revisas cada cambio? Cuéntamelo en [LinkedIn](https://www.linkedin.com/in/enrique-montano-espinoza).

*Contenido informativo; no es asesoría financiera.*
