import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const MainLayout: React.FC = () => (
  <div className="min-h-screen overflow-hidden bg-ink text-white">
    <Navbar />
    <main><Outlet /></main>
    <Footer />
  </div>
);

export default MainLayout;
