import { useState, useCallback } from 'react';

interface SellSnModalState {
  isOpen: boolean;
  storeId: string;
  productId?: string;
  groupId?: string;
  email?: string;
  quantity?: number;
}

export const useCustomSellSn = () => {
  const [modalState, setModalState] = useState<SellSnModalState>({
    isOpen: false,
    storeId: '',
  });

  const openModal = useCallback((
    storeId: string,
    productId?: string,
    groupId?: string,
    email?: string,
    quantity?: number
  ) => {
    setModalState({
      isOpen: true,
      storeId,
      productId,
      groupId,
      email,
      quantity,
    });
  }, []);

  const closeModal = useCallback(() => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  }, []);

  return {
    modalState,
    openModal,
    closeModal,
  };
};