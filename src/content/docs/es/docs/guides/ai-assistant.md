---
title: Crea alertas con ChatGPT, Claude, Gemini o Grok
description: Conecta tu cuenta de Vallax a tu asistente de IA y gestiona tus búsquedas hablando con él.
sidebar:
  order: 7
---

Puedes conectar tu cuenta de Vallax a **ChatGPT**, **Claude**, **Gemini**, **Grok** o cualquier asistente compatible con **MCP** y pedirle las cosas con tus propias palabras, igual que se lo pedirías a una persona:

- «Avísame cuando salga una Nintendo Switch Lite por menos de 90 € en Wallapop»
- «¿A cuánto se vende de segunda mano un iPhone 13 de 128 GB?»
- «¿Qué búsquedas tengo activas?»
- «Pausa mis búsquedas de zapatillas»

El asistente crea o cambia la búsqueda en tu cuenta y los avisos te siguen llegando a la **app de Vallax**, como siempre. No tienes que saber nada técnico: solo hay que conectarlo una vez.

## Antes de empezar

- Necesitas tener **cuenta de Vallax** (la de la app).
- La conexión se hace desde la **web** del asistente, en el ordenador o en el navegador del móvil: [chatgpt.com](https://chatgpt.com) o [claude.ai](https://claude.ai), o la del asistente que uses. Una vez conectado, también funciona en sus apps.
- Esta es la dirección que te pedirán. Es la misma para todo el mundo:

```
https://backend.vallax.es/mcp
```

## Conectar con Claude

1. Entra en [claude.ai](https://claude.ai) y abre **Personalizar → Conectores**.
2. Pulsa **+ Añadir** y después **Añadir conector personalizado**.
3. Escribe **Vallax** como nombre, pega la dirección de arriba y pulsa **Continuar**.
4. Claude detecta solo la autenticación: déjala como está y pulsa **Continuar**.
5. En **Autenticación**, elige **Iniciar sesión ahora** y pulsa **Añadir**.
6. Se abrirá la página de Vallax: **inicia sesión** con el mismo Google, Apple o email que usas en la app y pulsa **Permitir**.

Listo. En una conversación nueva, pulsa **+ → Conectores** abajo a la izquierda y comprueba que Vallax está activado.

## Conectar con ChatGPT

1. Entra en [chatgpt.com](https://chatgpt.com) y abre **Configuración → Aplicaciones**.
2. Pulsa **Explorar catálogo**.
3. Arriba a la derecha, pulsa **Agregar** y elige **Agregar MCP personalizado**.
4. Rellena los datos:
   - **Nombre:** Vallax
   - **Descripción:** opcional, puedes dejarla vacía.
   - **URL de conexión:** la dirección de arriba.
   - **Autenticación:** OAuth.
5. Acepta las condiciones y crea la aplicación.
6. ChatGPT te pedirá **conectarla** antes de usarla. Se abrirá la página de Vallax: **inicia sesión** con el mismo Google, Apple o email que usas en la app y pulsa **Permitir**.

En el chat, activa Vallax desde el botón **+** si ChatGPT no lo usa por su cuenta.

> Los nombres de los menús pueden cambiar un poco según la versión y el plan que tengas. En el plan gratuito de Claude puedes añadir un conector personalizado.

## Conectar con otros asistentes (Gemini, Grok…)

Vallax funciona con cualquier asistente que permita añadir conectores **MCP**, no solo con ChatGPT y Claude. Los pasos son casi siempre los mismos:

1. Busca en sus ajustes la opción para añadir un **conector**, **servidor MCP** o **integración**.
2. Pega la dirección de arriba y, si te lo pide, elige **OAuth** como autenticación.
3. Se abrirá la página de Vallax: **inicia sesión** con el mismo Google, Apple o email que usas en la app y pulsa **Permitir**.

## Qué puede hacer el asistente

- **Ver tus búsquedas** y explicarte qué vigila cada una.
- **Crear búsquedas nuevas** con palabras clave, palabras a excluir, precio, plataformas, categoría y zona. También puede añadir vendedores, instrucciones para la IA y, en Pro, regex. Puede crear varias de una vez (hasta 20).
- **Cambiar, pausar, reactivar o borrar** búsquedas.
- **Buscar anuncios publicados ahora mismo** en Wallapop, Vinted y Todocolección.
- **Decirte a cuánto se vende algo** de segunda mano antes de crear la búsqueda.
- **Enseñarte tus últimos avisos.**
- **Decirte tu plan, tu saldo de tokens y tus puntos**, y darte tu código de invitación.
- **Responder dudas sobre Vallax**: planes, tokens de IA, puntos o límites.

## Límites

Las búsquedas que crea el asistente cuentan igual que las que creas en la app, así que se aplican los mismos [límites de tu plan](/es/docs/guides/plans).

Buscar anuncios en directo y consultar precios de mercado:

- En el plan **Gratis** tienes **2 consultas al día**, entre búsquedas de anuncios y precios. Se renuevan a medianoche (hora de España) y las consultas que fallan no cuentan.
- En **Plus y Pro** no hay límite diario.
- En todos los planes, como protección, hay un máximo de **20 consultas cada 10 minutos**.

## Privacidad y desconexión

- El asistente solo puede hacer lo de la lista de arriba. **No ve tu contraseña** ni tus datos de pago.
- Revisa lo que te propone antes de confirmar, sobre todo si vas a borrar búsquedas.
- Para desconectarlo, quita **Vallax** de los conectores o aplicaciones en los ajustes de tu asistente.

## Si algo no funciona

- **No me deja iniciar sesión:** usa el mismo método que en la app. Si entraste con Google en el móvil, entra con Google también aquí.
- **El asistente dice que no tiene acceso a Vallax:** comprueba que el conector está activado en esa conversación y vuelve a conectarlo si hace falta.
- ¿Sigue sin ir? Escríbenos en el [grupo de Telegram](https://t.me/vallax_group).
