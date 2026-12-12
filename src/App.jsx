import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import HandmadeValues from './components/HandmadeValues/HandmadeValues.jsx'
import Catalog from './components/Catalog/Catalog.jsx'
import Stones from './components/Stones/Stones.jsx'
import Contact from './components/Contact/Contact.jsx'
import Footer from './components/Footer/Footer.jsx'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HandmadeValues />
        <Catalog />
        <Stones />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
