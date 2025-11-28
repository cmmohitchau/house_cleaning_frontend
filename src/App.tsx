import { BrowserRouter , Routes , Route } from 'react-router-dom'
import { Services } from './pages/Services'
import { Bookings } from './pages/Bookings'
import { Profile } from './pages/Profile'
import { MyBooking } from './pages/MyBooking'
import SignUpPage from './pages/Singup'
import SigninPage from './pages/Signin'
import { Home } from './pages/Home'
import Navbar from './components/Navbar'
import { CreateService } from './pages/CreateService'
import { CreateBooking } from './pages/CreateBooking'
import { DeleteService } from './pages/DeleteService'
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
        <Route path='*' element={<div>404 Not Found</div>} />
        <Route path='/createService' element={<CreateService />} />
        <Route path='/create-booking' element={<CreateBooking />} />
        <Route path='/deleteService' element={<DeleteService />} />
      </Routes>
      
    </BrowserRouter>
  )
}

export default App
