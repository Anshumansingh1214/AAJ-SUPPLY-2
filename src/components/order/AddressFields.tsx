import { Address } from '@/types/order';
import FormField from './FormField';

interface AddressFieldsProps {
  address: Address;
  onChange: (field: keyof Address, value: string) => void;
}

const AddressFields = ({ address, onChange }: AddressFieldsProps) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    <div className="sm:col-span-2">
      <FormField label="Full Name" value={address.name} onChange={v => onChange('name', v)} placeholder="Enter full name" />
    </div>
    <div className="sm:col-span-2">
      <FormField label="Address" value={address.address} onChange={v => onChange('address', v)} placeholder="Street address" />
    </div>
    <FormField label="City" value={address.city} onChange={v => onChange('city', v)} placeholder="City" />
    <FormField label="Pincode" value={address.pincode} onChange={v => onChange('pincode', v)} placeholder="6-digit pincode" />
  </div>
);

export default AddressFields;
