import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { ChatWidget } from './components/ChatWidget';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Dashboard />
      <ChatWidget />
    </div>
  );
}

export default App;
