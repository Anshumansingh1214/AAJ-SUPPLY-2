import { Address } from '@/types/order';
import FormField from './FormField';

interface AddressFieldsProps {
  address: Address;
  onChange: (field: keyof Address, value: string) => void;
  errors?: Partial<Record<keyof Address, string>>;
}

const AddressFields = ({ address, onChange, errors = {} }: AddressFieldsProps) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    <div className="sm:col-span-2">
      <FormField label="Full Name" value={address.name} onChange={v => onChange('name', v)} placeholder="Enter full name" error={errors.name} />
    </div>
    <div className="sm:col-span-2">
      <FormField label="Address" value={address.address} onChange={v => onChange('address', v)} placeholder="Street address" error={errors.address} />
    </div>
    <FormField label="City" value={address.city} onChange={v => onChange('city', v)} placeholder="City" error={errors.city} />
    <FormField label="Pincode" value={address.pincode} onChange={v => onChange('pincode', v)} placeholder="6-digit pincode" error={errors.pincode} />
  </div>
);

export default AddressFields;
