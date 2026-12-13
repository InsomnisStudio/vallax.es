---
title: Cómo crear tu primera búsqueda
description: Aprende a configurar una búsqueda útil sin complicarte.
sidebar:
  order: 2
---

Crear una búsqueda en Vallax es sencillo: le dices qué buscas y cuánto quieres pagar, y Vallax se encarga del resto. Si quieres afinar más, el formulario tiene varios campos que conviene entender para que los avisos sean realmente útiles.

No hace falta complicarlo todo desde el principio. Lo importante es saber para qué sirve cada parte y usar solo lo necesario. Esta guía sigue el mismo orden que el formulario.

## La forma rápida: escríbelo como lo dirías

En la pestaña **Búsquedas**, toca la barra **¿Qué buscas?** y escribe lo que quieres. Es la forma más rápida de crear una búsqueda:

- Con **una o dos palabras** (`bugaboo`, `nintendo switch`), Vallax busca exactamente eso.
- Con **una frase**, como `carrito bugaboo en Madrid por menos de 200`, la IA la convierte en una búsqueda completa: palabras clave, precio, zona, plataformas y categoría. Si dices algo como la talla, el color o el estado, también aplica los filtros de Wallapop y Vinted, y te avisa si alguna plataforma no permite ese filtro.

Debajo verás los anuncios de las **últimas 24 horas** que habrían encajado, lo que suelen pedir por ese artículo y un resumen de lo que ha decidido la IA: por ejemplo, otras formas de escribirlo que también busca o plataformas donde no lo busca porque ahí no se vende. Puedes ajustar el precio, la zona, la categoría y las plataformas desde los botones de arriba y, cuando te guste, pulsar **Guardar búsqueda**.

Entender la frase **no gasta tokens de IA**. La frase puede tener hasta 200 caracteres, y si haces muchas seguidas (más de 10 en un minuto) tendrás que esperar un poco.

Si quieres controlar cada detalle, pulsa el icono de **Más filtros** (el de los controles deslizantes) junto a la barra y se abre el formulario completo, que se explica a continuación campo a campo. En el formulario, el botón **?** de arriba abre una ayuda rápida sobre cada campo.

### Cambiar una búsqueda con una frase

Al editar una búsqueda, arriba tienes el cuadro **¿Qué quieres cambiar?**. Escribe el cambio con tus palabras, por ejemplo `me llegan muchas fundas` o `súbelo hasta 150 €`, y Vallax lo aplica en el formulario y te dice qué ha cambiado. Tampoco gasta tokens. El cambio no se guarda hasta que guardes la búsqueda, y puedes **Deshacerlo**.

## ¿Qué buscas? (palabras clave)

Es el campo más importante. Le dice a Vallax qué tipo de anuncio quieres encontrar.

Escribe las palabras como en un buscador. Cada palabra se convierte en una etiqueta y **el anuncio tendrá que contenerlas todas, en cualquier orden**. Debajo, Vallax te resume la búsqueda: «Te avisaremos si el anuncio contiene…».

Si necesitas una frase exacta, escríbela **entre comillas**: `"play station 2"`.

### Alternativas: varias formas de decir lo mismo

Con **Añadir alternativa (O)** puedes añadir varias **opciones**. Cada opción se comprueba por separado y basta con que se cumpla **una** para que el anuncio pase el filtro.

Por ejemplo:

- Opción 1: `nintendo switch` → el anuncio debe contener *nintendo* **y** *switch*.
- Opción 2: `consola nintendo`
- Opción 3: `"switch oled"`

Las alternativas sirven para sinónimos y para las distintas formas de escribir lo mismo (`PS4`, `PlayStation 4`…).

Cuantas más palabras pongas en una misma opción, menos anuncios encajarán.

### Cómo coincide el texto

- Las palabras clave **no distinguen mayúsculas ni tildes**: `halcon` encuentra «Halcón» y `nino` encuentra «niño».
- La coincidencia **no es estricta por palabra completa**. Si buscas `tractor`, también puede encajar `extractor`.
- Además del título y la descripción, Vallax también tiene en cuenta la **marca** del anuncio cuando la plataforma la indica.

Si necesitas algo más estricto, usa comillas o, en Pro, una **regex**.

### Límite de palabras clave

El número de palabras clave por búsqueda depende de tu plan: **5 en Gratis, 15 en Plus e ilimitadas en Pro**. El mismo límite se aplica a **Sin estas palabras**.

## Sin estas palabras

Hace lo contrario que las palabras clave: descarta los anuncios que contengan ciertas palabras.

Un caso típico sería buscar una consola pero no querer anuncios que pongan `mando`, `roto`, `para piezas` o `caja vacía`. Debajo del campo tienes sugerencias para añadirlas con un toque. Es una forma muy útil de quitar ruido sin tocar el resto de la búsqueda.

## Dónde buscar: plataformas y categoría

Elige dónde debe buscar Vallax: Wallapop, Vinted, Milanuncios y Todocolección. Puedes elegir las cuatro en cualquier plan, también en el **Gratis**.

Cada plataforma tiene su propio bloque, con su **Categoría** y, en Wallapop y Vinted, sus filtros propios.

La **categoría** es opcional. Cada plataforma tiene su propio árbol de categorías. Úsala solo si la búsqueda te trae resultados de otro tipo de producto.

### Filtros de Wallapop y Vinted

Wallapop y Vinted tienen filtros propios que el formulario no tiene: **km, año, marca, estado, talla, color, material**… Para usarlos en Vallax:

1. Haz la búsqueda en Wallapop o Vinted con esos filtros.
2. Copia el enlace de la búsqueda.
3. En el bloque de esa plataforma, toca **Filtros de Wallapop** o **Filtros de Vinted** y pega el enlace. Los filtros se importan al momento y aparecen como etiquetas que puedes quitar una a una.

Vallax solo se queda con esos filtros propios: el precio, la categoría y las palabras clave van en el formulario. Si el enlace es de una categoría concreta (coches, ropa, pisos…), Vallax te propone usarla como **Categoría**, porque esos filtros solo tienen sentido dentro de ella. Si después cambias de categoría, se quitan.

Ten en cuenta que **solo te avisaremos de anuncios que indiquen esos datos**: si pides una talla y el anuncio no dice la talla, no te llega. Si algún filtro del enlace todavía no está soportado, Vallax te lo dice y aplica el resto.

## Delimita los resultados: precio y zona

Los dos son opcionales. Déjalos vacíos para no descartar nada.

- **Precio máximo o rango (€):** indica un máximo o un rango mínimo–máximo.
- **Zona:** elige una ubicación y un radio máximo, por ejemplo Alicante a 50 km. Tiene sentido cuando quieres comprar cerca, ver el artículo en persona o evitar desplazamientos.

Si pones un máximo o un radio muy ajustados, recibirás menos avisos.

### Importante: Vinted

En **Vinted** la zona no se aplica, porque la plataforma no ofrece una localización lo bastante precisa para trabajar con distancias. Seguirás recibiendo anuncios de fuera de tu zona aunque la configures.

## Nombre (opcional)

Solo sirve para reconocer la búsqueda en tu lista. No afecta a los resultados. Si lo dejas vacío, Vallax usa tus palabras clave.

## Más filtros

### Vendedores

- **Solo de estos vendedores:** la búsqueda se centra en esos usuarios.
- **Nunca de estos vendedores:** sus anuncios se descartan.

Útil si ya conoces vendedores que te interesan o, al contrario, quieres evitar cuentas concretas. Si no sabes cómo encontrar el identificador de un vendedor, mira [esta guía](/es/guides/get-seller-identifier).

### Dónde mirar en el anuncio

Para cada filtro de texto (palabras, palabras a ignorar, regex y regex a ignorar) puedes elegir si se comprueba en el **título**, en la **descripción** o en **ambos**.

En **Vinted** no hay descripción, así que los filtros se comprueban en el **título** y en la **marca**.

## Inteligencia artificial

Con **Revisar cada anuncio con IA** puedes darle una instrucción extra a la inteligencia artificial de Vallax en **Instrucciones para la IA** (hasta 1.000 caracteres).

La IA es un **segundo filtro**: no se aplica a todos los anuncios. Primero se pasan tus palabras, precio, zona y demás filtros y, solo después, la IA revisa los anuncios que ya han encajado y descarta los que no cumplan tu instrucción. **Nunca añade anuncios** que tus filtros no hubieran encontrado.

### Qué analiza

La IA puede revisar:

- Las **fotos** del anuncio: eliges entre **Sin fotos**, **1**, **3** o **Todas**. Sin fotos, solo lee el texto.
- El **título**.
- La **descripción**, cuando la plataforma la ofrece.
- El **precio**.
- En **Vinted**, también la **marca**.

### Para qué sirve

La IA es útil cuando quieres confirmar algo que no siempre queda claro solo con palabras clave.

Ejemplo: tu búsqueda puede detectar `PS4`, pero eso no significa que el anuncio sea una consola. Podría ser un mando, una caja vacía o un accesorio. En ese caso, puedes añadir una instrucción como esta:

`Quiero que sea una consola PlayStation 4 completa, no un mando ni un accesorio.`

Así la IA usa el texto y las imágenes para comprobar si el anuncio realmente es lo que buscas.

### Usar el precio con contexto

La IA también puede relacionar el precio con lo que incluye el anuncio, algo que un precio mínimo o máximo no puede expresar:

`Acepta anuncios de hasta 40 € si incluyen juegos; si no incluyen juegos, acepta solo hasta 20 €.`

### Tokens de IA

Cada anuncio que revisa la IA gasta **tokens de IA**, encaje o no. El gasto depende sobre todo del número de fotos analizadas y de la longitud del anuncio.

- Cualquier plan, también **Gratis**, puede usar la IA si tiene tokens.
- Para activarla en una búsqueda necesitas tener saldo de tokens.
- Si tu saldo llega a 0, la revisión con IA se desactiva, pero la búsqueda sigue funcionando sin ella.

Para gastar menos, usa palabras clave concretas, palabras a ignorar y un rango de precio: así la IA solo revisa los anuncios que de verdad pueden interesarte. Y elige **Sin fotos** o **1** si con eso basta.

Cómo conseguir tokens (Pro, paquetes y tienda de puntos) está explicado en [Planes y tokens de IA](/es/docs/guides/plans#tokens-de-ia).

## Precisión avanzada: regex (solo Pro)

Una **regex** es una forma de buscar patrones de texto más concretos. No hace falta en búsquedas normales, pero puede venir bien cuando las palabras clave se te quedan cortas: variantes de nombres, modelos o formatos de texto.

- **Regex personalizado:** funciona como una alternativa más a las palabras clave. El anuncio pasa si encaja con tus palabras clave **o** con el patrón. Ejemplo: `^(leica|hasselblad).*m[0-9]`
- **Regex a ignorar:** descarta los anuncios que cumplan el patrón aunque encajen con el resto. Ejemplo: `(replica|copia|inspirad[oa])`

Vallax compara el texto **en minúsculas y sin tildes**, así que escribe los patrones en minúsculas y sin tildes (o empieza con `(?i)`).

Para hacer pruebas, una página útil es **regex101**. Usa el motor de **Rust**.

Las regex son una función del plan **Pro**. Si bajas de plan, las búsquedas con regex se pausan hasta que las edites (más en [Planes](/es/docs/guides/plans#si-bajas-de-plan)).

## Prueba la búsqueda antes de guardarla

Mientras rellenas el formulario, abajo verás cuántos avisos al día recibirías más o menos (**≈ N avisos al día**). Vallax lo calcula con los anuncios publicados en las **últimas 24 horas**.

Pulsa **Ver ejemplos** para ver algunos de esos anuncios. Son anuncios ya publicados, no avisos: no aparecerán en tu lista.

Si salen demasiados, ponle un precio máximo o añade alguna palabra más. Si no sale ninguno, lo más habitual es que falle alguna palabra clave, o que el precio, la zona o la categoría sean demasiado estrictos.

Con una búsqueda ya guardada, puedes hacer lo mismo desde sus acciones con **Probar búsqueda**.

## Gestionar tus búsquedas

En la pestaña **Búsquedas** tienes todas tus búsquedas y cuántas te permite tu plan.

- Toca una búsqueda para **editarla** y usa el interruptor para **pausarla o activarla**.
- Desliza a la izquierda para **eliminarla**. Durante unos segundos puedes **Deshacer**.
- Mantén pulsada una búsqueda o toca **⋮** para ver sus acciones: editar, probar, compartir o eliminar.
- Cada búsqueda te muestra cuántos avisos al día genera, más o menos, y cuándo llegó el último.

Si una búsqueda pasa **un mes sin avisos y sin que la edites**, Vallax la borra y te lo notifica. Puedes volver a crearla cuando quieras.

## Compartir e importar búsquedas

Desde las acciones de una búsqueda puedes **Compartir búsqueda**: Vallax genera un código y lo copia al portapapeles. Quien lo reciba puede usar **Importar búsqueda**, revisarla y guardarla. El código caduca a los **7 días**.

Si la búsqueda importada usa opciones de Pro (como regex) y tú no tienes Pro, tendrás que quitarlas para poder guardarla.

## Recomendación para empezar

Si es tu primera búsqueda, lo más práctico es esto:

1. Escribe lo que buscas en la barra **¿Qué buscas?**, con el precio si lo tienes claro.
2. Si te salen anuncios que no son, añade palabras en **Sin estas palabras** o alternativas para los sinónimos.
3. Añade **zona** si quieres comprar cerca.
4. Fíjate en cuántos avisos al día recibirías antes de guardar.
5. Usa la **IA** cuando necesites relacionar texto, fotos y precio o aplicar condiciones que los filtros básicos no pueden expresar.

Con eso ya puedes montar búsquedas bastante finas sin complicarte demasiado.
