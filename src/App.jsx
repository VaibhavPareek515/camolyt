import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Room } from './components/Room'
import { Director } from './components/Director'
import { Home } from './components/Home'
import { Navbar } from './components/Navbar'
import { Meet } from './components/Meet'
import { Direct } from './components/Direct'

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route element={<Home />} path='/' />
          <Route path={"/meet"} element={<Meet />} />
          <Route path='/room/:roomId' element={<Room />} />
          <Route path='/director' element={<Direct />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
