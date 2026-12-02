/* ==========================================================================
   IBM Plex — fuentes alojadas en el propio proyecto (next/font/local)
   --------------------------------------------------------------------------
   Antes se descargaban de Google Fonts en cada build (next/font/google). Si
   Google respondía mal en ese momento, el build de Netlify fallaba
   ("An error occurred in next/font", dic 2026). Con los woff2 en el repo, el
   build no depende de ningún servicio externo.

   Los archivos de `./files/` son IBM Plex (SIL OFL 1.1, ver `files/OFL.txt`)
   del repo google/fonts, recortados a los rangos latin + latin-ext de Google
   Fonts con `pyftsubset` (un woff2 por peso/estilo). Plex Sans se instancia
   desde la variable con `fonttools varLib.instancer` (wdth=100).

   next/font/local exige que cada llamada vaya asignada a una const de módulo,
   con rutas relativas a este archivo. Las fuentes de las landings de cliente
   van aparte (`future-thinking.ts`) para no precargarlas en toda la web.
   ========================================================================== */

import localFont from 'next/font/local'

/* Web principal ---------------------------------------------------------- */

export const ibmPlexSerif = localFont({
  src: [
    { path: './files/IBMPlexSerif-Light.woff2', weight: '300', style: 'normal' },
    { path: './files/IBMPlexSerif-LightItalic.woff2', weight: '300', style: 'italic' },
    { path: './files/IBMPlexSerif-Regular.woff2', weight: '400', style: 'normal' },
    { path: './files/IBMPlexSerif-Italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-ibm-plex-serif',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Times New Roman',
})

export const ibmPlexMono = localFont({
  src: [
    { path: './files/IBMPlexMono-Regular.woff2', weight: '400', style: 'normal' },
    { path: './files/IBMPlexMono-Medium.woff2', weight: '500', style: 'normal' },
    { path: './files/IBMPlexMono-SemiBold.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
  preload: true,
})
