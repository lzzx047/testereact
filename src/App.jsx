import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './componentes/Header'
import Footer from './componentes/Footer'

function App() {
  

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>



    </Routes>
    <Footer/>
    </>
  )
}

export default App
