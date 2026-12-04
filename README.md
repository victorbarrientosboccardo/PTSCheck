# PTSCheck · Auditor de PTS de mantenimiento

**www.PTSCheck.com** · una solución del ecosistema Invictum.

PTSCheck recibe un Procedimiento de Trabajo Seguro (PTS) de mantenimiento minero y hace dos cosas:

1. **Lo audita** con la Pauta Única INVICTUM:
   - 10 criterios, 8 fallas graves y categorías A a D;
   - 14 mediciones automáticas, entre ellas legibilidad INFLESZ, pasos, siglas, claves y formato;
   - requisitos separados en legal Chile, buenas prácticas internacionales y estándar del cliente.

   El informe se descarga en Word o Markdown y sigue la plantilla estándar del proyecto, la del informe del MTO-005.
2. **Lo devuelve corregido.** Claude reescribe el documento aplicando las brechas del informe, marca cada cambio con [M1], [m1]… y agrega una tabla «Resumen de cambios». Lo descargas en Word, con la fuente y los colores del original, para revisarlo y aprobarlo.

> El puntaje es una estimación de consultoría, no una certificación. La aprobación del PTS y la responsabilidad legal son de la empresa y de sus profesionales competentes.

## Cómo funciona

```
Navegador (public/index.html)                         Servidor (api/)                Anthropic
- lee Word/PDF, anonimiza RUT, correos, teléfonos  →  api/claude.js guarda la    →  API de Claude
- mide las 14 mediciones con código                    clave de la API y reenvía     (Sonnet 5.5)
- calcula el puntaje con código                        el texto en streaming
- arma el informe y el Word corregido
```

- La clave de la API de Anthropic **solo vive en el servidor**, nunca llega al navegador.
- La aplicación **no guarda documentos**: todo ocurre en la sesión del navegador.
- El puntaje lo calcula el código, no la IA. La IA califica cada criterio con su evidencia, y el código aplica las reglas: tope 6 sin elemento obligatorio, máximo 49 con falla grave y criterios que no aplican.

## Archivos

| Archivo | Para qué |
| --- | --- |
| `public/index.html` | La aplicación completa (interfaz, mediciones, puntaje, informe, corrección, Word) |
| `public/vendor/` | Librerías para leer Word y PDF y generar Word (ver `THIRD_PARTY_NOTICES.md`) |
| `api/claude.js` | Puente seguro con la API de Claude (streaming) |
| `api/config.js` | Dice a la página si el servidor está configurado y si pide clave |
| `server.js` | Servidor para usar PTSCheck en tu computador |
| `vercel.json` | Configuración para publicar en Vercel (hasta 300 s por llamada) |
| `.env.example` | Variables que hay que configurar |

## Publicarlo en internet (GitHub + Vercel)

**Antes de empezar necesitas:**

- una cuenta en [GitHub](https://github.com);
- una cuenta en [Vercel](https://vercel.com), que puedes crear entrando con GitHub;
- una clave de la API de Anthropic, que se obtiene en [console.anthropic.com](https://console.anthropic.com) → API Keys, con saldo cargado.

### 1. Subir los archivos a GitHub

1. En GitHub: **New repository** → nombre `ptscheck` → **Private** → **Create repository**.
2. En la página del repositorio vacío, haz clic en **uploading an existing file**.
3. Descomprime el .zip en tu computador y arrastra **todo el contenido de la carpeta** `ptscheck`, con sus subcarpetas `api`, `public` y `docs`. No arrastres la carpeta misma.
4. **Commit changes.**

El archivo `.gitignore` impide subir el archivo `.env` con tus claves. Nunca escribas la clave de la API dentro de un archivo del repositorio.

### 2. Publicar en Vercel

1. En Vercel: **Add New… → Project** → elige el repositorio `ptscheck` → **Import**.
2. Framework Preset: **Other**. No cambies nada más.
3. En **Environment Variables** agrega:
   - `ANTHROPIC_API_KEY` = tu clave de Anthropic (obligatoria).
   - `APP_PASSWORD` = una clave larga que darás a los usuarios (recomendada: sin ella, cualquiera con el enlace gasta tu saldo).
4. **Deploy.** En un minuto tendrás una dirección del tipo `ptscheck.vercel.app`.
5. Para usar tu dominio, en Vercel ve a **Settings → Domains** y agrega `ptscheck.com` y `www.ptscheck.com`. Luego copia en tu proveedor de dominio los registros DNS que indica Vercel.

Cada vez que subas un cambio a GitHub, Vercel publica la nueva versión sola.

### Variables de entorno

| Variable | Obligatoria | Valor por defecto | Para qué |
| --- | --- | --- | --- |
| `ANTHROPIC_API_KEY` | Sí | — | Clave de la API de Anthropic |
| `APP_PASSWORD` | Recomendada | (sin clave) | Clave de acceso que la página pide a los usuarios |
| `ANTHROPIC_MODEL` | No | `claude-sonnet-5-5` | Modelo de Claude |
| `MAX_OUTPUT_TOKENS` | No | `32000` | Tope de largo de cada respuesta |

## Usarlo en tu computador

Requiere [Node.js](https://nodejs.org) 18 o superior. No usa dependencias externas.

```bash
cp .env.example .env      # y escribe tu ANTHROPIC_API_KEY y APP_PASSWORD
npm start                 # abre http://localhost:3000
```

## Costos

- **API de Claude:** con Sonnet 5.5, US$2 por millón de tokens de entrada y US$10 por millón de salida.
  - Una auditoría de un PTS largo (unas 14.000 palabras) cuesta del orden de US$0,40.
  - Corregirlo cuesta del orden de US$0,30 a 0,60 más, porque Claude reescribe el documento completo.
  - Revisa los precios vigentes en la documentación de Anthropic y el gasto real en console.anthropic.com.
- **Vercel:** el plan gratuito sirve para empezar. Si una llamada larga se corta por tiempo, el plan Pro permite llamadas más largas.

## Seguridad y datos personales

- **Uso interno de INVICTUM:** el sitio pide la clave de acceso (`APP_PASSWORD`) y no se deja indexar por buscadores (`robots.txt`, etiqueta `noindex`). Comparte el enlace y la clave solo con el equipo, y cambia la clave en Vercel si alguien deja de trabajar con ustedes.

- PTSCheck anonimiza RUT, correos y teléfonos en el navegador antes de enviar el texto. Los nombres que el usuario indique se reemplazan por su cargo. El usuario revisa el texto antes de auditar.
- Con la API comercial de Anthropic, los términos comerciales impiden entrenar modelos con el contenido del cliente. Confirma el plazo de conservación de datos en el acuerdo vigente y pide «retención cero» si un cliente lo exige.
- Ley 21.719 de datos personales: antes de usarla con clientes, ten firmada la autorización de uso de documentos, la política de privacidad y el contrato de encargo de tratamiento. Revísalo con un abogado.

## Limitaciones conocidas (v1.0 beta)

- Solo lee PDF con texto; los escaneados quedan fuera.
- Sobre PDF, varias mediciones son aproximadas y el formato no se puede medir. Para el informe estándar conviene subir el Word.
- La medición de siglas sin glosar es aproximada: revisa la lista.
- El PTS corregido es un **borrador**:
  - se arma por partes, así que revisa la numeración y las referencias cruzadas;
  - lo que no tiene fuente queda marcado [a validar];
  - los nombres anonimizados quedan como [cargo].
- Antes de vender, el criterio debe pasar el piloto de calibración: 20 a 30 PTS comparados con un experto.

---

© 2026 INVICTUM SpA. Todos los derechos reservados. Pauta Única INVICTUM (Guía INVICTUM v6, Anexo E).
