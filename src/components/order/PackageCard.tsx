import { Package } from '@/types/order';
import FormField from './FormField';
import { X } from 'lucide-react';

interface PackageCardProps {
  pkg: Package;
  index: number;
  canRemove: boolean;
  onUpdate: (field: keyof Package, value: string | number) => void;
  onRemove: () => void;
}

const PackageCard = ({ pkg, index, canRemove, onUpdate, onRemove }: PackageCardProps) => (
  <div className="rounded-lg border border-border bg-background p-4 animate-fade-in relative group">
    <div className="flex items-center justify-between mb-3">
      <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-md">
        Package #{index + 1}
      </span>
      {canRemove && (
        <button
          onClick={onRemove}
          className="flex items-center justify-center w-7 h-7 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          aria-label="Remove package"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      <div className="col-span-2 sm:col-span-3">
        <FormField label="Package Label" value={pkg.name} onChange={v => onUpdate('name', v)} placeholder="e.g. Electronics Box" />
      </div>
      <FormField label="Weight (kg)" type="number" value={pkg.weight} onChange={v => onUpdate('weight', v === '' ? '' : Number(v))} placeholder="0.0" min="0" />
      <FormField label="Length (cm)" type="number" value={pkg.length} onChange={v => onUpdate('length', v === '' ? '' : Number(v))} placeholder="0" min="0" />
      <FormField label="Width (cm)" type="number" value={pkg.width} onChange={v => onUpdate('width', v === '' ? '' : Number(v))} placeholder="0" min="0" />
      <FormField label="Height (cm)" type="number" value={pkg.height} onChange={v => onUpdate('height', v === '' ? '' : Number(v))} placeholder="0" min="0" />
      <div className="col-span-2 sm:col-span-1">
        <FormField label="Value (₹)" type="number" value={pkg.declaredValue} onChange={v => onUpdate('declaredValue', v === '' ? '' : Number(v))} placeholder="0" min="0" />
      </div>
    </div>
  </div>
);

export default PackageCard;
