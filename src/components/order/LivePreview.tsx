import { OrderData } from '@/types/order';
import { useMemo } from 'react';
import { Package, Truck, AlertTriangle, Shield, Calendar, Hash, ArrowRight } from 'lucide-react';

interface LivePreviewProps {
  order: OrderData;
}

const LivePreview = ({ order }: LivePreviewProps) => {
  const stats = useMemo(() => {
    const totalPackages = order.packages.length;
    const totalWeight = order.packages.reduce((sum, p) => sum + (typeof p.weight === 'number' ? p.weight : 0), 0);
    const totalValue = order.packages.reduce((sum, p) => sum + (typeof p.declaredValue === 'number' ? p.declaredValue : 0), 0);
    return { totalPackages, totalWeight, totalValue };
  }, [order.packages]);

  const hasConsignor = order.consignor.name || order.consignor.city;
  const hasConsignee = order.consignee.name || order.consignee.city;

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-success animate-pulse-dot" />
          <h2 className="text-lg font-bold text-foreground">Live Preview</h2>
        </div>
        <span className={`
          px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider
          ${order.deliveryType === 'express'
            ? 'bg-express/15 text-express'
            : 'bg-primary/10 text-primary'
          }
        `}>
          {order.deliveryType}
        </span>
      </div>

      {/* Order Info */}
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Hash className="w-3.5 h-3.5" />
            <span className="font-mono text-xs text-foreground">{order.orderId}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            <span className="text-foreground">
              {order.shipmentDate
                ? new Date(order.shipmentDate + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                : '—'
              }
            </span>
          </div>
        </div>
      </div>

      {/* Route */}
      {(hasConsignor || hasConsignee) && (
        <div className="rounded-xl border border-border bg-card p-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">From</p>
              <p className="text-sm font-semibold text-foreground truncate">{order.consignor.name || '—'}</p>
              <p className="text-xs text-muted-foreground truncate">
                {[order.consignor.city, order.consignor.pincode].filter(Boolean).join(' - ') || 'Not specified'}
              </p>
            </div>
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 shrink-0">
              <ArrowRight className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0 text-right">
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">To</p>
              <p className="text-sm font-semibold text-foreground truncate">{order.consignee.name || '—'}</p>
              <p className="text-xs text-muted-foreground truncate">
                {[order.consignee.city, order.consignee.pincode].filter(Boolean).join(' - ') || 'Not specified'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-border bg-card p-3 text-center">
          <p className="text-2xl font-bold text-foreground">{stats.totalPackages}</p>
          <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mt-0.5">Packages</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-3 text-center">
          <p className="text-2xl font-bold text-foreground">{stats.totalWeight.toFixed(1)}</p>
          <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mt-0.5">Weight (kg)</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-3 text-center">
          <p className="text-2xl font-bold text-foreground">₹{stats.totalValue.toLocaleString('en-IN')}</p>
          <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mt-0.5">Value</p>
        </div>
      </div>

      {/* Indicators */}
      {(order.fragile || order.insuranceRequired) && (
        <div className="flex gap-2 flex-wrap">
          {order.fragile && (
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-warning/10 text-warning text-xs font-semibold animate-fade-in">
              <AlertTriangle className="w-3.5 h-3.5" />
              Fragile
            </span>
          )}
          {order.insuranceRequired && (
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-success/10 text-success text-xs font-semibold animate-fade-in">
              <Shield className="w-3.5 h-3.5" />
              Insured
            </span>
          )}
        </div>
      )}

      {/* Package List */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="px-4 py-3 border-b border-border bg-muted/50">
          <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider flex items-center gap-2">
            <Package className="w-3.5 h-3.5 text-primary" />
            Package Details
          </h4>
        </div>
        <div className="divide-y divide-border">
          {order.packages.map((pkg, i) => {
            const hasData = pkg.name || pkg.weight || pkg.declaredValue;
            return (
              <div key={pkg.id} className="px-4 py-3 animate-slide-in" style={{ animationDelay: `${i * 50}ms` }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded text-[10px] font-bold bg-primary/10 text-primary flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {pkg.name || `Package #${i + 1}`}
                    </span>
                  </div>
                  {typeof pkg.declaredValue === 'number' && pkg.declaredValue > 0 && (
                    <span className="text-sm font-semibold text-foreground">₹{pkg.declaredValue.toLocaleString('en-IN')}</span>
                  )}
                </div>
                {hasData && (
                  <div className="flex gap-4 mt-1.5 ml-7">
                    {typeof pkg.weight === 'number' && pkg.weight > 0 && (
                      <span className="text-xs text-muted-foreground">{pkg.weight} kg</span>
                    )}
                    {typeof pkg.length === 'number' && typeof pkg.width === 'number' && typeof pkg.height === 'number' &&
                     pkg.length > 0 && pkg.width > 0 && pkg.height > 0 && (
                      <span className="text-xs text-muted-foreground">{pkg.length}×{pkg.width}×{pkg.height} cm</span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Empty state hint */}
      {!hasConsignor && !hasConsignee && (
        <div className="text-center py-6 text-muted-foreground">
          <Truck className="w-10 h-10 mx-auto mb-2 opacity-30" />
          <p className="text-sm">Start filling the form to see a live preview</p>
        </div>
      )}
    </div>
  );
};

export default LivePreview;
