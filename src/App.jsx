import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import HomePage from './HomePage';
import PriceChecker from './PriceChecker';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
