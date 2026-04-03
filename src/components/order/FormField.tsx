interface FormFieldProps {
  label: string;
  type?: string;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  mono?: boolean;
  min?: string;
}

const FormField = ({ label, type = 'text', value, onChange, placeholder, readOnly, mono, min }: FormFieldProps) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-medium text-muted-foreground">{label}</label>
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      readOnly={readOnly}
      min={min}
      className={`
        h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground
        placeholder:text-muted-foreground/50
        focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary
        transition-all duration-200
        ${readOnly ? 'bg-muted cursor-default' : ''}
        ${mono ? 'font-mono tracking-wider text-xs' : ''}
      `}
    />
  </div>
);

export default FormField;
