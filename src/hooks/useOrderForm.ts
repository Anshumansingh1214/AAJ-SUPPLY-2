import { useState, useCallback } from 'react';
import { OrderData, createInitialOrder, createEmptyPackage, Address, DeliveryType, Package } from '@/types/order';

export const useOrderForm = () => {
  const [order, setOrder] = useState<OrderData>(createInitialOrder);

  const updateField = useCallback(<K extends keyof OrderData>(field: K, value: OrderData[K]) => {
    setOrder(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateAddress = useCallback((type: 'consignor' | 'consignee', field: keyof Address, value: string) => {
    setOrder(prev => ({
      ...prev,
      [type]: { ...prev[type], [field]: value },
    }));
  }, []);

  const updatePackage = useCallback((id: string, field: keyof Package, value: string | number) => {
    setOrder(prev => ({
      ...prev,
      packages: prev.packages.map(pkg =>
        pkg.id === id ? { ...pkg, [field]: value } : pkg
      ),
    }));
  }, []);

  const addPackage = useCallback(() => {
    setOrder(prev => ({
      ...prev,
      packages: [...prev.packages, createEmptyPackage()],
    }));
  }, []);

  const removePackage = useCallback((id: string) => {
    setOrder(prev => ({
      ...prev,
      packages: prev.packages.length > 1
        ? prev.packages.filter(pkg => pkg.id !== id)
        : prev.packages,
    }));
  }, []);

  return {
    order,
    updateField,
    updateAddress,
    updatePackage,
    addPackage,
    removePackage,
  };
};
