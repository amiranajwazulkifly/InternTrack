import { forwardRef, type ComponentPropsWithoutRef } from "react";

import { cn } from "../../utils/cn";

interface FieldProps {
  label?: string;
  hint?: string;
  error?: string;
}

type InputProps = ComponentPropsWithoutRef<"input"> & FieldProps;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, hint, id, label, ...props }, ref) => {
    const descriptionId = error || hint ? `${id}-description` : undefined;

    return (
      <div>
        {label && (
          <label className="ui-label" htmlFor={id}>
            {label}
          </label>
        )}
        <input
          aria-describedby={descriptionId}
          aria-invalid={Boolean(error)}
          className={cn("ui-control", className)}
          id={id}
          ref={ref}
          {...props}
        />
        {(error || hint) && (
          <p className={error ? "ui-error" : "ui-caption"} id={descriptionId}>
            {error || hint}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

type SelectProps = ComponentPropsWithoutRef<"select"> & FieldProps;

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ children, className, error, hint, id, label, ...props }, ref) => {
    const descriptionId = error || hint ? `${id}-description` : undefined;

    return (
      <div>
        {label && (
          <label className="ui-label" htmlFor={id}>
            {label}
          </label>
        )}
        <select
          aria-describedby={descriptionId}
          aria-invalid={Boolean(error)}
          className={cn("ui-control", className)}
          id={id}
          ref={ref}
          {...props}
        >
          {children}
        </select>
        {(error || hint) && (
          <p className={error ? "ui-error" : "ui-caption"} id={descriptionId}>
            {error || hint}
          </p>
        )}
      </div>
    );
  },
);

Select.displayName = "Select";

type TextareaProps = ComponentPropsWithoutRef<"textarea"> & FieldProps;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, hint, id, label, ...props }, ref) => {
    const descriptionId = error || hint ? `${id}-description` : undefined;

    return (
      <div>
        {label && (
          <label className="ui-label" htmlFor={id}>
            {label}
          </label>
        )}
        <textarea
          aria-describedby={descriptionId}
          aria-invalid={Boolean(error)}
          className={cn("ui-control min-h-28 resize-y", className)}
          id={id}
          ref={ref}
          {...props}
        />
        {(error || hint) && (
          <p className={error ? "ui-error" : "ui-caption"} id={descriptionId}>
            {error || hint}
          </p>
        )}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
