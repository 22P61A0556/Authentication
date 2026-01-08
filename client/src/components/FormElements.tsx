import React, { InputHTMLAttributes, useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function Input({ label, type = "text", className, ...props }: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className="form-group">
      <label className="label">{label}</label>
      <div className="input-wrapper">
        <input 
          type={inputType} 
          className="input" 
          {...props} 
        />
        {isPassword && (
          <button 
            type="button" 
            className="input-icon" 
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
    </div>
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
}

export function Button({ children, loading, variant = 'primary', disabled, ...props }: ButtonProps) {
  return (
    <button 
      className={`btn btn-${variant}`} 
      disabled={loading || disabled} 
      {...props}
    >
      {loading && <Loader2 className="animate-spin" size={20} />}
      {children}
    </button>
  );
}
