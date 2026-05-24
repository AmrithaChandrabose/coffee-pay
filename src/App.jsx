
import { Route, Routes } from 'react-router'
import './App.css'
import Header from './Components/Header'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import Footer from './Components/Footer'
import Bill from './Components/Bill'

function App() {

  return (
<>
  <div className="d-flex flex-column min-vh-100">

    <Header />

    {/* Page Content */}
    <div className="flex-grow-1">
      <Routes>
        <Route path='' element={<Home />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/bill' element={<Bill />} />
      </Routes>
    </div>

    <Footer />

  </div>
</>
  )
}

export default App
