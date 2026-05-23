import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import useStore from './store/useStore'
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Square from './pages/Square'
import Profile from './pages/Profile'
import UserDetail from './pages/UserDetail'
import Messages from './pages/Messages'
import Chat from './pages/Chat'
import Likes from './pages/Likes'
import Dates from './pages/Dates'
import Settings from './pages/Settings'
import Notifications from './pages/Notifications'

function App() {
  const currentUser = useStore(state => state.currentUser)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!currentUser ? <Login /> : <Navigate to="/" />} />
        <Route path="/register" element={!currentUser ? <Register /> : <Navigate to="/" />} />
        
        <Route path="/" element={currentUser ? <Layout /> : <Navigate to="/login" />}>
          <Route index element={<Home />} />
          <Route path="square" element={<Square />} />
          <Route path="profile" element={<Profile />} />
          <Route path="user/:id" element={<UserDetail />} />
          <Route path="messages" element={<Messages />} />
          <Route path="chat/:id" element={<Chat />} />
          <Route path="likes" element={<Likes />} />
          <Route path="dates" element={<Dates />} />
          <Route path="settings" element={<Settings />} />
          <Route path="notifications" element={<Notifications />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
