import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import ProtectedRoute from "./ProtectedRoute";
import { useUserData } from './context/UserContext'
const App = () => {
  const { logoutUser, username } = useUserData()
  function handleLogout() {
    logoutUser()
  }
  return (
    <BrowserRouter>
      {/* Navigation */}
      <nav>
        <Link to="/">Home</Link> {" "}

        {username && <Link to="/dashboard">Dashboard</Link>}
        {
          username ? <Link style={{ float: 'right' }} onClick={handleLogout} >Logout</Link> : <Link to="/login" style={{ float: 'right' }}>Login</Link>
        }


      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App