import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Layout/Header';
import { Home } from './pages/Home';
import { ChordDetector } from './pages/ChordDetector';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-zinc-950 text-white">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detect" element={<ChordDetector />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
