import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './components/Home';

// Placeholder for guides, we will implement them next
import WalletGuide from './pages/WalletGuide';
import BlockchainGuide from './pages/BlockchainGuide';
import CryptoGuide from './pages/CryptoGuide';
import NFTGuide from './pages/NFTGuide';
import DeFiGuide from './pages/DeFiGuide';
import DAOGuide from './pages/DAOGuide';
import SecurityGuide from './pages/SecurityGuide';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="guide/wallets" element={<WalletGuide />} />
          <Route path="guide/blockchain" element={<BlockchainGuide />} />
          <Route path="guide/crypto" element={<CryptoGuide />} />
          <Route path="guide/nfts" element={<NFTGuide />} />
          <Route path="guide/defi" element={<DeFiGuide />} />
          <Route path="guide/daos" element={<DAOGuide />} />
          <Route path="guide/security" element={<SecurityGuide />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
