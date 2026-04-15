import Navbar from './components/Layout/Navbar';
import MobileNav from './components/Layout/MobileNav';
import Square from './pages/Square/Square';
import Matches from './pages/Matches/Matches';
import Messages from './pages/Messages/Messages';
import Profile from './pages/Profile/Profile';
import ProfileModal from './components/ProfileModal/ProfileModal';
import { useStore } from './store/useStore';

function App() {
  const { activeTab, selectedProfile } = useStore();

  const renderContent = () => {
    switch (activeTab) {
      case 'square':
        return <Square />;
      case 'matches':
        return <Matches />;
      case 'messages':
        return <Messages />;
      case 'profile':
        return <Profile />;
      default:
        return <Square />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pt-16">
        {renderContent()}
      </main>
      <MobileNav />
      
      {/* Global Profile Modal */}
      {selectedProfile && <ProfileModal />}
    </div>
  );
}

export default App;
