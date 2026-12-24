---
layout: ../../../layouts/Site.astro
title: Shell Plugin Protocol
description: Una propuesta abierta de interoperabilidad para servicios de plugins de shells.
docs: true
---
# Shell Plugin Protocol

**Borrador 1.2 · 21 de diciembre de 2026**

SPP es un nombre provisional para una propuesta abierta de interoperabilidad. El servicio sin interfaz gráfica de un plugin puede ejecutarse sin modificaciones en hosts que admitan su runtime y las capacidades requeridas. Cada shell desarrolla su propio frontend y conserva el control de su arquitectura, runtime y API nativas.

[Lee el borrador completo de la especificación (en inglés) →](./specification/)

## El contrato común

- **Núcleo:** mensajes JSON, identidad, negociación de capacidades, ciclo de vida, estado retenido, comandos, eventos y errores. El servicio indica explícitamente que está listo, momento en que su estado inicial se hace visible como una instantánea.
- **Estado y disponibilidad:** el estado pertenece a la instancia del servicio y desaparece cuando termina o falla. Un estado ausente significa desconocido o no disponible. El host informa por separado de la disponibilidad del servicio y de los motivos de fallo.
- **Comandos y eventos:** las llamadas tienen un plazo y como máximo una respuesta terminal. Los eventos son transitorios, con pérdidas observables en caso de sobrecarga. Los comandos nunca deben descartarse silenciosamente.
- **Acceso y confianza:** las interfaces de los plugins son privadas por defecto. Los plugins declaran capacidades públicas o sensibles y el host controla el acceso antes de la entrega. El borrador presupone plugins de confianza que se ejecutan con la autoridad del usuario.

## Perfiles y capacidades

La conformidad mínima propuesta es el núcleo más al menos un perfil de ejecución estandarizado. `exec`, que utiliza JSON por líneas en la entrada y salida estándar, es la base recomendada para la interoperabilidad. `luau@1` es un perfil provisional. El soporte de cada capacidad se declara y negocia individualmente, por lo que la conformidad con el protocolo y la compatibilidad con un plugin concreto son cuestiones distintas.

| Estado | Alcance |
| --- | --- |
| Especificado | Envoltorio del núcleo, handshake, señal de preparación, estado, disponibilidad, comandos, ciclo de vida y modelo de acceso. `exec`, `system.log`, `system.exec@1`. |
| Provisional | Eventos y control de sobrecarga, conexiones de frontends, `luau@1`, manifiesto del paquete, suite de conformidad y host de referencia. `system.fs@1`, `system.http@1`, `system.clipboard@1`, `system.open@1`, `shell.notify@1`, `shell.outputs@1`. |
| Aplazado | Otras capacidades, descripciones de interfaces de servicios, descubrimiento de proveedores y consentimiento, aislamiento de procesos, perfil de compatibilidad separado de Noctalia, nombre y gobernanza. |

## Estado actual

Dos experimentos de compatibilidad probaron cinco servicios de Noctalia sin modificaciones, incluido Bitwarden sin sesión iniciada. En el segundo experimento, un almacén de estado dedicado a la compatibilidad superó las 10 pruebas de aceptación y reprodujo los 8 comportamientos registrados de Noctalia. La fase de investigación ha concluido y el perfil de compatibilidad separado se ha aplazado.

Splinter ya aloja servicios `exec` de confianza mediante un adaptador basado en el borrador 1.2. El ejemplo en Python superó una prueba de integración sin compositor y se ejecutó sobre el bus real, donde publicó estado, respondió a un comando y se reinició tras forzar el cierre del proceso. La siguiente prueba de portabilidad consiste en ejecutar un servicio en el host de referencia y en Splinter, cada uno con su propio frontend. La reciprocidad con Noctalia sigue aplazada.

SPP sigue siendo una propuesta. Su estandarización requiere que un segundo host independiente implemente el protocolo y comparta su gobernanza. El nombre, la gobernanza y varias decisiones técnicas siguen abiertas para futuros colaboradores.

## Participa

Si mantienes un shell o desarrollas plugins, tus casos de uso pueden ayudar a definir el contrato. Sigue a la [organización Splinter](https://github.com/splinter-shell) a medida que evolucione la propuesta.
