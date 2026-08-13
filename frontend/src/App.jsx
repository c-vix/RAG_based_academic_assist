import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/layout/Header';
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import InstitutionPage from './pages/InstitutionPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Header />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/institutions" element={
              <main className="app-main"><HomePage /></main>
            } />
            <Route path="/institution/:id" element={
              <main className="app-main"><InstitutionPage /></main>
            } />
            <Route path="*" element={
              <main className="app-main"><NotFoundPage /></main>
            } />
          </Routes>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
