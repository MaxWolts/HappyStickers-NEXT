import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import Header from '@components/Header/Header'
import Footer from '@components/Footer/Footer'
import MarqueeBand from '@components/Marquee/MarqueeBand'
import Providers from './providers'
import styles from './layout.module.css'
import '../styles/tokens.css'
import '../global.css'

const headingFont = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const bodyFont = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'HappyStickers',
    template: '%s | HappyStickers',
  },
  icons: {
    shortcut: '/images/favicon.ico',
  },
}

type RootLayoutProps = {
  children: React.ReactNode
}

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${headingFont.variable} ${bodyFont.variable}`}
    >
      <body>
        <Providers>
          <a href="#main" className={styles.skipLink}>
            Saltar al contenido
          </a>
          <Header />
          <main id="main" tabIndex={-1} className={styles.main}>
            {children}
          </main>
          <MarqueeBand text="HappyStickers siempre contigo" />
          <Footer />
        </Providers>
      </body>
    </html>
  )
}

export default RootLayout
