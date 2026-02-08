import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavigationBar from './components/layout/NavigationBar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import VideosPage from './pages/VideosPage';
import PlansPage from './pages/PlansPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <NavigationBar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/plans" element={<PlansPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
