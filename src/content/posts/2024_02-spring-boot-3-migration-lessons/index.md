---
title: "Lecciones tras migrar servicios de Spring Boot 2 a 3"
description: "Siete aprendizajes reales tras meses actualizando decenas de servicios y artefactos de Spring Boot 2.x a 3.x."
tags: [ "technology", "java", "spring" ]
date: 2024-02-29
categories:
  - "technology"
slug: "2024-02-spring-boot-3-migration-lessons"
language: "es"
draft: false
---

> 📝 **Nota:** Este artículo se publicó originalmente el 29 de febrero de 2024 en mi perfil de [**LinkedIn**](https://www.linkedin.com/in/marcosdlcs/). Lo traigo también aquí para conservarlo en mi blog personal.

Tras varios meses (casi años) actualizando decenas de servicios y artefactos de **Spring Boot 2.x a 3.x** puedo afirmar que:

- Es posible que tengas **dependencias que en realidad no necesites** pero que están en tus proyectos _"por si acaso"_. Eso está feo. 🧟

- **Alejarte mucho de las convenciones del _framework_** dificulta enormemente la actualización. No reinventes la rueda. 🌵

- Hay librerías de uso muy común con **documentación bastante mejorable** (por no decir muy deficiente). 👎

- **Gradle es muy potente**, pero es tan configurable que puedes encontrarte proyectos condenadamente distintos a otros. 🔋

- **Confía en el criterio del Spring Team** en cuanto a versiones de dependencias. Saben lo que se hacen. 🎢

- **No hay mejor manera para conocer un servicio medianamente complejo que actualizarlo.** Primero lo odiarás, eso sí. El cariño vendrá luego, si viene. 🫂

- **Migrar un proyecto, ver cómo arranca**, lo bien que funciona con las nuevas versiones y las mejoras en consumo y rendimiento es glorioso. 🥰

## 🤖 ¿IA?

Este post se ha realizado **sin ningún tipo de ayuda** de herramientas de IA generativa.
