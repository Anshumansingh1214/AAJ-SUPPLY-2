import { useState, useCallback, useMemo } from 'react';
import { OrderData, createInitialOrder, createEmptyPackage, Address, Package } from '@/types/order';

export interface ValidationErrors {
  shipmentDate?: string;
  consignor: Partial<Record<keyof Address, string>>;
  consignee: Partial<Record<keyof Address, string>>;
  packages: Record<string, Partial<Record<keyof Package, string>>>;
}

const emptyErrors = (): ValidationErrors => ({
  consignor: {},
  consignee: {},
  packages: {},
});

const validatePincode = (v: string) => v && !/^\d{6}$/.test(v) ? 'Must be 6 digits' : undefined;

export const useOrderForm = () => {
  const [order, setOrder] = useState<OrderData>(createInitialOrder);
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);

  const markTouched = useCallback((field: string) => {
    setTouched(prev => new Set(prev).add(field));
  }, []);

  const errors = useMemo<ValidationErrors>(() => {
    const e = emptyErrors();
    const show = (field: string) => submitted || touched.has(field);

    if (show('shipmentDate') && !order.shipmentDate) e.shipmentDate = 'Required';

    (['consignor', 'consignee'] as const).forEach(type => {
      const addr = order[type];
      if (show(`${type}.name`) && !addr.name) e[type].name = 'Required';
      if (show(`${type}.address`) && !addr.address) e[type].address = 'Required';
      if (show(`${type}.city`) && !addr.city) e[type].city = 'Required';
      if (show(`${type}.pincode`)) {
        if (!addr.pincode) e[type].pincode = 'Required';
        else { const pe = validatePincode(addr.pincode); if (pe) e[type].pincode = pe; }
      }
    });

    order.packages.forEach(pkg => {
      const pe: Partial<Record<keyof Package, string>> = {};
      if (show(`pkg.${pkg.id}.name`) && !pkg.name) pe.name = 'Required';
      if (show(`pkg.${pkg.id}.weight`)) {
        if (pkg.weight === '' || pkg.weight === 0) pe.weight = 'Required';
        else if (typeof pkg.weight === 'number' && pkg.weight < 0) pe.weight = 'Invalid';
      }
      if (show(`pkg.${pkg.id}.declaredValue`) && (pkg.declaredValue === '' || (typeof pkg.declaredValue === 'number' && pkg.declaredValue < 0))) {
        pe.declaredValue = 'Required';
      }
      if (Object.keys(pe).length > 0) e.packages[pkg.id] = pe;
    });

    return e;
  }, [order, touched, submitted]);

  const isValid = useMemo(() => {
    return !errors.shipmentDate &&
      Object.keys(errors.consignor).length === 0 &&
      Object.keys(errors.consignee).length === 0 &&
      Object.keys(errors.packages).length === 0;
  }, [errors]);

  const updateField = useCallback(<K extends keyof OrderData>(field: K, value: OrderData[K]) => {
    setOrder(prev => ({ ...prev, [field]: value }));
    markTouched(field);
  }, [markTouched]);

  const updateAddress = useCallback((type: 'consignor' | 'consignee', field: keyof Address, value: string) => {
    setOrder(prev => ({ ...prev, [type]: { ...prev[type], [field]: value } }));
    markTouched(`${type}.${field}`);
  }, [markTouched]);

  const updatePackage = useCallback((id: string, field: keyof Package, value: string | number) => {
    setOrder(prev => ({
      ...prev,
      packages: prev.packages.map(pkg => pkg.id === id ? { ...pkg, [field]: value } : pkg),
    }));
    markTouched(`pkg.${id}.${field}`);
  }, [markTouched]);

  const addPackage = useCallback(() => {
    setOrder(prev => ({ ...prev, packages: [...prev.packages, createEmptyPackage()] }));
  }, []);

  const removePackage = useCallback((id: string) => {
    setOrder(prev => ({
      ...prev,
      packages: prev.packages.length > 1 ? prev.packages.filter(pkg => pkg.id !== id) : prev.packages,
    }));
  }, []);

  const handleSubmit = useCallback(() => {
    setSubmitted(true);
    return isValid;
  }, [isValid]);

  return { order, errors, isValid, updateField, updateAddress, updatePackage, addPackage, removePackage, handleSubmit };
};
