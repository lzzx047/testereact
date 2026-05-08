import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './componentes/Header'
import Footer from './componentes/Footer'
import Exercicio1 from './pages/Exercicio1'
import Home from './pages/Home'
import Exercicio2 from './pages/Exercicio2'

function App() {
  

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
    
      <Route path='/exercicio1' element={<Exercicio1/>}/>
      <Route path='/exercicio2' element={<Exercicio2/>}/>


    </Routes>
    <Footer/>
    </>
  )
}

export default App
