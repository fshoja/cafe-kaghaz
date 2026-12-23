
import type { Metadata } from 'next'
import './globals.css'

import MainLayout from './components/layout/MainLayout'

export const metadata: Metadata = {
  metadataBase: new URL('https://cafekaghaz.vercel.app'),
  title: {
    default: 'کافه‌کاغذ | مجله‌ای برای لحظه‌های خواندن',
    template: '%s | کافه‌کاغذ',
  },
  description:
    'کافه‌کاغذ مجله‌ای فارسی درباره کتاب، ادبیات و سبک زندگی است؛ جایی برای کشف کتاب‌های تازه، آشنایی با نویسندگان و لذت بردن از دنیای واژه‌ها.',
  keywords: [
    'کافه‌کاغذ',
    'کتاب',
    'ادبیات',
    'مجله فارسی',
    'معرفی کتاب',
    'سبک زندگی',
    'مطالعه',
  ],
  applicationName: 'CafeKaghaz',
  openGraph: {
    title: 'کافه‌کاغذ | مجله‌ای برای لحظه‌های خواندن',
    description: 'جایی برای علاقه‌مندان به کتاب، ادبیات و دنیای واژه‌ها.',
    type: 'website',
    locale: 'fa_IR',
    siteName: 'کافه‌کاغذ',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  )
}
