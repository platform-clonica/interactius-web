/* ==========================================================================
   Fuentes de las landings de cliente (Bershka · Future Thinking, CaixaBank)
   --------------------------------------------------------------------------
   Cada digest vive fuera de `app/[locale]/`, así que necesita su propio root
   layout con su `<html>`. Para no repetir la configuración en cada uno, se
   declara aquí una sola vez y los layouts importan `ftFontsClass`.

   Mismos woff2 locales que la web (ver `plex.ts`): el build no depende de
   Google Fonts. Va en un módulo aparte para que la web principal no
   precargue estas fuentes.
   ========================================================================== */

import localFont from 'next/font/local'

const ftMono = localFont({
  src: [
    { path: './files/IBMPlexMono-Regular.woff2', weight: '400', style: 'normal' },
    { path: './files/IBMPlexMono-Medium.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-ft-mono',
  display: 'swap',
})

const ftSerif = localFont({
  src: [
    { path: './files/IBMPlexSerif-Light.woff2', weight: '300', style: 'normal' },
    { path: './files/IBMPlexSerif-Regular.woff2', weight: '400', style: 'normal' },
  ],
  variable: '--font-ft-serif',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
})

const ftSans = localFont({
  src: [
    { path: './files/IBMPlexSans-Regular.woff2', weight: '400', style: 'normal' },
    { path: './files/IBMPlexSans-Medium.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-ft-sans',
  display: 'swap',
})

/** Clases con las CSS variables de las tres familias, para el `<html>`. */
export const ftFontsClass = `${ftMono.variable} ${ftSerif.variable} ${ftSans.variable}`
