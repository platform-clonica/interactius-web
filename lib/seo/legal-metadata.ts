import type { Metadata } from 'next'

import { buildPageMetadata } from '@/lib/seo/metadata.config'
import { localizedPath, localizedUrl } from '@/lib/i18n/navigation'
import type { Locale } from '@/lib/i18n/config'

type LegalRouteId = '/aviso-legal' | '/politica-privacidad' | '/politica-cookies' | '/terminos'

/**
 * Metadata de las páginas legales.
 *
 * Los textos legales solo existen en castellano: `messages/{ca,en}/legal.json`
 * contienen el mismo texto ES. Si cada locale se declarara canónica de sí
 * misma, Google vería 3 páginas idénticas y las marcaría como "Duplicada: el
 * usuario no ha indicado ninguna versión canónica" (GSC, dic 2026).
 *
 * Mientras no haya traducción, CA/EN declaran como canónica la versión ES y
 * el hreflang solo lista ES. La página CA/EN sigue sirviéndose (con el menú y
 * el pie en su idioma) para quien llega desde el footer.
 *
 * Cuando se traduzcan, volver a `pathname: localizedPath(route, locale)` +
 * `alternates: getAlternates(route)`.
 */
export function buildLegalPageMetadata(route: LegalRouteId, locale: Locale): Metadata {
  const esUrl = localizedUrl(route, 'es')
  return buildPageMetadata({
    locale,
    routeId: route,
    pathname: localizedPath(route, 'es'),
    alternates: { es: esUrl, 'x-default': esUrl },
  })
}
