import { OrderData, Address, Package, DeliveryType } from '@/types/order';
import FormSection from './FormSection';
import FormField from './FormField';
import AddressFields from './AddressFields';
import PackageCard from './PackageCard';
import { Truck, UserCircle, MapPin, Package as PackageIcon, Settings, Plus } from 'lucide-react';

interface OrderFormProps {
  order: OrderData;
  updateField: <K extends keyof OrderData>(field: K, value: OrderData[K]) => void;
  updateAddress: (type: 'consignor' | 'consignee', field: keyof Address, value: string) => void;
  updatePackage: (id: string, field: keyof Package, value: string | number) => void;
  addPackage: () => void;
  removePackage: (id: string) => void;
}

const OrderForm = ({ order, updateField, updateAddress, updatePackage, addPackage, removePackage }: OrderFormProps) => {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3 mb-1">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
          <Truck className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-foreground">Create Shipment</h2>
          <p className="text-xs text-muted-foreground">Fill in the details below</p>
        </div>
      </div>

      {/* Shipment Details */}
      <FormSection title="Shipment Details" icon={<Truck className="w-4 h-4" />}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <FormField label="Order ID" value={order.orderId} onChange={() => {}} readOnly mono />
          <FormField label="Shipment Date" type="date" value={order.shipmentDate} onChange={v => updateField('shipmentDate', v)} />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-muted-foreground">Delivery Type</label>
            <div className="flex gap-2 h-10">
              {(['standard', 'express'] as DeliveryType[]).map(type => (
                <button
                  key={type}
                  onClick={() => updateField('deliveryType', type)}
                  className={`
                    flex-1 rounded-lg text-sm font-medium capitalize transition-all duration-200 border
                    ${order.deliveryType === type
                      ? type === 'express'
                        ? 'bg-express text-express-foreground border-express shadow-sm'
                        : 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'bg-background text-muted-foreground border-input hover:border-foreground/20'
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

      {/* Consignor */}
      <FormSection title="Consignor (Sender)" icon={<UserCircle className="w-4 h-4" />}>
        <AddressFields address={order.consignor} onChange={(f, v) => updateAddress('consignor', f, v)} />
      </FormSection>

      {/* Consignee */}
      <FormSection title="Consignee (Receiver)" icon={<MapPin className="w-4 h-4" />}>
        <AddressFields address={order.consignee} onChange={(f, v) => updateAddress('consignee', f, v)} />
      </FormSection>

      {/* Packages */}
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
            />
          ))}
          <button
            onClick={addPackage}
            className="flex items-center justify-center gap-2 h-11 rounded-lg border-2 border-dashed border-primary/30 text-primary text-sm font-medium hover:bg-primary/5 hover:border-primary/50 transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            Add Package
          </button>
        </div>
      </FormSection>

      {/* Additional Options */}
      <FormSection title="Additional Options" icon={<Settings className="w-4 h-4" />}>
        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={order.fragile}
              onChange={e => updateField('fragile', e.target.checked)}
              className="w-4.5 h-4.5 rounded border-input text-primary focus:ring-ring accent-primary"
            />
            <div>
              <span className="text-sm font-medium text-foreground">Fragile</span>
              <p className="text-xs text-muted-foreground">Handle with extra care</p>
            </div>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={order.insuranceRequired}
              onChange={e => updateField('insuranceRequired', e.target.checked)}
              className="w-4.5 h-4.5 rounded border-input text-primary focus:ring-ring accent-primary"
            />
            <div>
              <span className="text-sm font-medium text-foreground">Insurance Required</span>
              <p className="text-xs text-muted-foreground">Protect your shipment value</p>
            </div>
          </label>
        </div>
      </FormSection>
    </div>
  );
};

export default OrderForm;
