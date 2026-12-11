import {Routes, Route} from 'react-router-dom'
import EnglishEducationPage from './pages/public/EnglishEducationPage'
import HomePage from './pages/public/HomePage'
import Header from './components/Header'
import AboutPage from './pages/public/AboutPage'

export default function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/english-education" element={<EnglishEducationPage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
    </>
  )
}

  
  
