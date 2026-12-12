import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import HandmadeValues from './components/HandmadeValues/HandmadeValues.jsx'
import Catalog from './components/Catalog/Catalog.jsx'
import Quiz from './components/Quiz/Quiz.jsx'
import Stones from './components/Stones/Stones.jsx'
import Contact from './components/Contact/Contact.jsx'
import Care from './components/Care/Care.jsx'
import Footer from './components/Footer/Footer.jsx'
import FavoritesDrawer from './components/FavoritesDrawer/FavoritesDrawer.jsx'
import FloatingInstagram from './components/FloatingInstagram/FloatingInstagram.jsx'
import { ProductModalProvider } from './context/ProductModalProvider.jsx'
import { FavoritesProvider } from './context/FavoritesProvider.jsx'

function App() {
  return (
    <FavoritesProvider>
      <ProductModalProvider>
        <Header />
        <main>
          <Hero />
          <HandmadeValues />
          <Catalog />
          <Quiz />
          <Stones />
          <Care />
          <Contact />
        </main>
        <Footer />
        <FavoritesDrawer />
        <FloatingInstagram />
      </ProductModalProvider>
    </FavoritesProvider>
  )
}

export default App
