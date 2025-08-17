import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import SellSnInitializer from './components/SellSnInitializer';
import CustomSellSnModal from './components/CustomSellSnModal';
import { useCustomSellSn } from './hooks/useCustomSellSn';
import Home from './pages/Home';
import Product from './pages/Product';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Discord from './pages/Discord';

function App() {
  const { modalState, openModal, closeModal } = useCustomSellSn();

  // Override the global SellSN function to use our custom modal
  React.useEffect(() => {
    window.openCustomSellSnModal = openModal;
  }, [openModal]);

  return (
    <Router>
      <SellSnInitializer />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/discord" element={<Discord />} />
        </Routes>
      </Layout>
      <CustomSellSnModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        storeId={modalState.storeId}
        productId={modalState.productId}
        groupId={modalState.groupId}
        email={modalState.email}
        quantity={modalState.quantity}
      />
    </Router>
  );
}

export default App;