import { ReactNode } from 'react';

interface FormSectionProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  className?: string;
}

const FormSection = ({ title, icon, children, className = '' }: FormSectionProps) => (
  <div className={`rounded-xl border border-border bg-card p-5 animate-fade-in ${className}`}>
    <div className="flex items-center gap-2.5 mb-4">
      <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary">
        {icon}
      </span>
      <h3 className="text-sm font-semibold text-foreground tracking-wide uppercase">{title}</h3>
    </div>
    {children}
  </div>
);

export default FormSection;
