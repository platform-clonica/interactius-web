import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

import { LegalContent } from '@/components/legal/LegalContent'
import { buildLegalPageMetadata } from '@/lib/seo/legal-metadata'
import { type Locale } from '@/lib/i18n/config'

interface PageProps {
  params: Promise<{ locale: Locale }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  return buildLegalPageMetadata('/politica-privacidad', locale)
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'legal' })

  type Block = Parameters<typeof LegalContent>[0]
  const data = t.raw('privacidad') as Block

  return <LegalContent {...data} />
}
