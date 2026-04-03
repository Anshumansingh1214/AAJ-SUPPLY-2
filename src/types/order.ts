export interface Package {
  id: string;
  name: string;
  weight: number | '';
  length: number | '';
  width: number | '';
  height: number | '';
  declaredValue: number | '';
}

export interface Address {
  name: string;
  address: string;
  city: string;
  pincode: string;
}

export type DeliveryType = 'standard' | 'express';

export interface OrderData {
  orderId: string;
  shipmentDate: string;
  deliveryType: DeliveryType;
  consignor: Address;
  consignee: Address;
  packages: Package[];
  fragile: boolean;
  insuranceRequired: boolean;
}

export const createEmptyPackage = (): Package => ({
  id: crypto.randomUUID(),
  name: '',
  weight: '',
  length: '',
  width: '',
  height: '',
  declaredValue: '',
});

export const generateOrderId = (): string => {
  const prefix = 'ORD';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
};

export const createInitialOrder = (): OrderData => ({
  orderId: generateOrderId(),
  shipmentDate: new Date().toISOString().split('T')[0],
  deliveryType: 'standard',
  consignor: { name: '', address: '', city: '', pincode: '' },
  consignee: { name: '', address: '', city: '', pincode: '' },
  packages: [createEmptyPackage()],
  fragile: false,
  insuranceRequired: false,
});
