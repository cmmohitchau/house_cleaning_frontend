import { BrowserRouter , Routes , Route } from 'react-router-dom'
import { Services } from './pages/Services'
import { Bookings } from './pages/Bookings'
import { Profile } from './pages/Profile'
import { MyBooking } from './pages/MyBooking'
import SignUpPage from './pages/Singup'
import SigninPage from './pages/Signin'
import { Home } from './pages/Home'
import Navbar from './components/Navbar'
function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<div>About Page</div>} />
        <Route path='/services' element={<Services />} />
        <Route path='/bookings' element={<Bookings />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/myBooking' element={<MyBooking />} />
        <Route path='/signin' element={<SigninPage />} />
        <Route path='/signup' element={<SignUpPage />} />
      </Routes>
      
    </BrowserRouter>
  )
}

export default App
