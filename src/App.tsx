import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import SquarePage from './pages/SquarePage'
import ProfilePage from './pages/ProfilePage'
import UserDetailPage from './pages/UserDetailPage'
import MessagesPage from './pages/MessagesPage'
import ChatPage from './pages/ChatPage'
import MyCenterPage from './pages/MyCenterPage'
import './App.css'

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="square" element={<SquarePage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="user/:userId" element={<UserDetailPage />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="chat/:userId" element={<ChatPage />} />
          <Route path="center" element={<MyCenterPage />} />
        </Route>
      </Routes>
    </AppProvider>
  )
}

export default App
