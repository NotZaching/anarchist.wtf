// SellSN Embed System Type Definitions
declare global {
  interface Window {
    initializeSellSnEmbed: () => void;
    openSellSnModal: (
      storeId: string,
      productId?: string,
      groupId?: string,
      email?: string,
      quantity?: number
    ) => void;
    closeSellSnModal: () => void;
    openCustomSellSnModal: (
      storeId: string,
      productId?: string,
      groupId?: string,
      email?: string,
      quantity?: number
    ) => void;
  }
}

export {};