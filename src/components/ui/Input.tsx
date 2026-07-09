import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const fieldBase =
  "w-full rounded-xl border border-white/10 bg-navy-dark/60 px-4 py-3 text-sm text-white placeholder:text-muted focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/40 transition-colors";

interface FieldWrapProps {
  label?: string;
  htmlFor?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

export function FieldWrap({ label, htmlFor, error, required, children }: FieldWrapProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={htmlFor} className="text-sm font-medium text-white/80">
          {label} {required && <span className="text-teal">*</span>}
        </label>
      )}
      {children}
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }
>(({ className, label, error, id, required, ...props }, ref) => (
  <FieldWrap label={label} htmlFor={id} error={error} required={required}>
    <input
      ref={ref}
      id={id}
      required={required}
      aria-invalid={!!error}
      className={cn(fieldBase, error && "border-red-400/60", className)}
      {...props}
    />
  </FieldWrap>
));
Input.displayName = "Input";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string }
>(({ className, label, error, id, required, ...props }, ref) => (
  <FieldWrap label={label} htmlFor={id} error={error} required={required}>
    <textarea
      ref={ref}
      id={id}
      required={required}
      aria-invalid={!!error}
      className={cn(fieldBase, "min-h-[120px] resize-y", error && "border-red-400/60", className)}
      {...props}
    />
  </FieldWrap>
));
Textarea.displayName = "Textarea";

export const Select = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement> & { label?: string; error?: string }
>(({ className, label, error, id, required, children, ...props }, ref) => (
  <FieldWrap label={label} htmlFor={id} error={error} required={required}>
    <select
      ref={ref}
      id={id}
      required={required}
      aria-invalid={!!error}
      className={cn(fieldBase, "appearance-none", error && "border-red-400/60", className)}
      {...props}
    >
      {children}
    </select>
  </FieldWrap>
));
Select.displayName = "Select";
