import './App.css'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import HeroImage from './components/HeroImage/HeroImage'
import SearchBrand from './components/SearchBrand/SearchBrand'
import SaveAndCompare from './components/SaveAndCompare/SaveAndCompare'
import VibeSection from './components/VibeSection/VibeSection'
import DataAccess from './components/DataAccess/DataAccess'
import JoinMailList from './components/JoinMailList/JoinMailList'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <>
      <Header />
      <Hero />
      <HeroImage />
      <div className="stacking-sections-container">
        <SearchBrand />
        <SaveAndCompare />
        <VibeSection />
        <DataAccess />
        <JoinMailList />
      </div>
      <Footer />
    </>
  )
}

export default App
