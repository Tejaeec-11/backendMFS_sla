import { BrowserRouter } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ToastBanner } from './components/ToastBanner';
import { AuthProvider } from './context/AuthContext';
import { PlatformProvider } from './context/PlatformContext';
import { AppRoutes } from './routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PlatformProvider>
          <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#171717]">
            <Navbar />
            <div className="flex-1">
              <AppRoutes />
            </div>
            <Footer />
            <ToastBanner />
          </div>
        </PlatformProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
