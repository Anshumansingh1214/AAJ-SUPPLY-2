import { useOrderForm } from '@/hooks/useOrderForm';
import OrderForm from '@/components/order/OrderForm';
import LivePreview from '@/components/order/LivePreview';
import { Package } from 'lucide-react';

const Index = () => {
  const { order, errors, isValid, updateField, updateAddress, updatePackage, addPackage, removePackage, handleSubmit } = useOrderForm();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-md shadow-primary/20">
            <Package className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="text-base font-bold text-foreground tracking-tight">ShipFlow</span>
          <span className="text-xs text-muted-foreground ml-1 hidden sm:inline">Logistics Platform</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <OrderForm
              order={order}
              errors={errors}
              isValid={isValid}
              updateField={updateField}
              updateAddress={updateAddress}
              updatePackage={updatePackage}
              addPackage={addPackage}
              removePackage={removePackage}
              handleSubmit={handleSubmit}
            />
          </div>
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-20">
              <LivePreview order={order} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
