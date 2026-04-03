import { OrderData, Address, Package, DeliveryType } from '@/types/order';
import { ValidationErrors } from '@/hooks/useOrderForm';
import FormSection from './FormSection';
import FormField from './FormField';
import AddressFields from './AddressFields';
import PackageCard from './PackageCard';
import { Truck, UserCircle, MapPin, Package as PackageIcon, Settings, Plus, Send } from 'lucide-react';
import { toast } from 'sonner';

interface OrderFormProps {
  order: OrderData;
  errors: ValidationErrors;
  isValid: boolean;
  updateField: <K extends keyof OrderData>(field: K, value: OrderData[K]) => void;
  updateAddress: (type: 'consignor' | 'consignee', field: keyof Address, value: string) => void;
  updatePackage: (id: string, field: keyof Package, value: string | number) => void;
  addPackage: () => void;
  removePackage: (id: string) => void;
  handleSubmit: () => boolean;
}

const OrderForm = ({ order, errors, isValid, updateField, updateAddress, updatePackage, addPackage, removePackage, handleSubmit }: OrderFormProps) => {
  const onSubmit = () => {
    const valid = handleSubmit();
    if (valid) {
      toast.success('Shipment created successfully!', { description: `Order ${order.orderId} is ready for dispatch.` });
    } else {
      toast.error('Please fix the errors before submitting.');
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3 mb-1">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/25 hover-scale">
          <Truck className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-foreground">Create Shipment</h2>
          <p className="text-xs text-muted-foreground">Fill in the details below</p>
        </div>
      </div>

      <FormSection title="Shipment Details" icon={<Truck className="w-4 h-4" />}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <FormField label="Order ID" value={order.orderId} onChange={() => {}} readOnly mono />
          <FormField label="Shipment Date" type="date" value={order.shipmentDate} onChange={v => updateField('shipmentDate', v)} error={errors.shipmentDate} />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted-foreground">Delivery Type</label>
            <div className="flex gap-2 h-10">
              {(['standard', 'express'] as DeliveryType[]).map(type => (
                <button
                  key={type}
                  onClick={() => updateField('deliveryType', type)}
                  className={`
                    flex-1 rounded-lg text-sm font-medium capitalize transition-all duration-300 border
                    active:scale-95
                    ${order.deliveryType === type
                      ? type === 'express'
                        ? 'bg-express text-express-foreground border-express shadow-md shadow-express/25'
                        : 'bg-primary text-primary-foreground border-primary shadow-md shadow-primary/25'
                      : 'bg-background text-muted-foreground border-input hover:border-foreground/20 hover:bg-muted/50'
                    }
                  `}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
      </FormSection>

      <FormSection title="Consignor (Sender)" icon={<UserCircle className="w-4 h-4" />}>
        <AddressFields address={order.consignor} onChange={(f, v) => updateAddress('consignor', f, v)} errors={errors.consignor} />
      </FormSection>

      <FormSection title="Consignee (Receiver)" icon={<MapPin className="w-4 h-4" />}>
        <AddressFields address={order.consignee} onChange={(f, v) => updateAddress('consignee', f, v)} errors={errors.consignee} />
      </FormSection>

      <FormSection title="Packages" icon={<PackageIcon className="w-4 h-4" />}>
        <div className="flex flex-col gap-3">
          {order.packages.map((pkg, i) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              index={i}
              canRemove={order.packages.length > 1}
              onUpdate={(field, value) => updatePackage(pkg.id, field, value)}
              onRemove={() => removePackage(pkg.id)}
              errors={errors.packages[pkg.id]}
            />
          ))}
          <button
            onClick={addPackage}
            className="flex items-center justify-center gap-2 h-11 rounded-lg border-2 border-dashed border-primary/30 text-primary text-sm font-medium hover:bg-primary/5 hover:border-primary/50 transition-all duration-300 active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            Add Package
          </button>
        </div>
      </FormSection>

      <FormSection title="Additional Options" icon={<Settings className="w-4 h-4" />}>
        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-3 cursor-pointer group p-2 rounded-lg hover:bg-muted/50 transition-colors duration-200">
            <input
              type="checkbox"
              checked={order.fragile}
              onChange={e => updateField('fragile', e.target.checked)}
              className="w-4 h-4 rounded border-input text-primary focus:ring-ring accent-primary"
            />
            <div>
              <span className="text-sm font-medium text-foreground">Fragile</span>
              <p className="text-xs text-muted-foreground">Handle with extra care</p>
            </div>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group p-2 rounded-lg hover:bg-muted/50 transition-colors duration-200">
            <input
              type="checkbox"
              checked={order.insuranceRequired}
              onChange={e => updateField('insuranceRequired', e.target.checked)}
              className="w-4 h-4 rounded border-input text-primary focus:ring-ring accent-primary"
            />
            <div>
              <span className="text-sm font-medium text-foreground">Insurance Required</span>
              <p className="text-xs text-muted-foreground">Protect your shipment value</p>
            </div>
          </label>
        </div>
      </FormSection>

      {/* Submit */}
      <button
        onClick={onSubmit}
        className={`
          flex items-center justify-center gap-2 h-12 rounded-xl text-sm font-semibold transition-all duration-300
          active:scale-[0.97] shadow-lg
          ${isValid
            ? 'bg-primary text-primary-foreground shadow-primary/30 hover:shadow-xl hover:shadow-primary/40'
            : 'bg-primary text-primary-foreground shadow-primary/20 opacity-90'
          }
        `}
      >
        <Send className="w-4 h-4" />
        Create Shipment
      </button>
    </div>
  );
};

export default OrderForm;
