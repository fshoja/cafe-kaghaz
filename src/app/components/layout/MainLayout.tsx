
import Header from '../header/Header'
import Footer from '../footer/Footer'
import { FavoriteProvider } from '../../context/FavoriteContext'
import { ThemeProvider } from '../../context/ThemeProvider'

type Props = {
  children: React.ReactNode
}

export default function MainLayout({ children }: Props) {
  return (
    <FavoriteProvider>
      <ThemeProvider>
        <Header />
        <div>{children}</div>
        <Footer />
      </ThemeProvider>
    </FavoriteProvider>
  )
}
