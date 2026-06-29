import React from 'react';

// Reusable elegant Shadcn-like components styled with Tailwind CSS

export const Card = ({ className = '', children, ...props }) => {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white text-slate-950 shadow-sm transition-all duration-200 hover:shadow-md hover:border-slate-300 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ className = '', children, ...props }) => {
  return (
    <div className={`flex flex-col space-y-1.5 p-5 sm:p-6 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardTitle = ({ className = '', children, ...props }) => {
  return (
    <div
      className={`font-display text-lg font-bold leading-none tracking-tight text-slate-900 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardDescription = ({ className = '', children, ...props }) => {
  return (
    <p className={`text-xs text-slate-400 ${className}`} {...props}>
      {children}
    </p>
  );
};

export const CardContent = ({ className = '', children, ...props }) => {
  return (
    <div className={`p-5 sm:p-6 pt-0 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardFooter = ({ className = '', children, ...props }) => {
  return (
    <div className={`flex items-center p-5 sm:p-6 pt-0 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const Button = ({ className = '', variant = 'default', size = 'default', children, ...props }) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer';
  
  const variants = {
    default: 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-sm shadow-emerald-600/15 hover:shadow-emerald-600/25',
    secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200 shadow-xs',
    outline: 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-xs',
    destructive: 'bg-rose-600 text-white hover:bg-rose-500 shadow-sm shadow-rose-600/15',
    ghost: 'hover:bg-slate-100 hover:text-slate-900 text-slate-600',
    link: 'text-emerald-600 underline-offset-4 hover:underline',
    buyer: 'bg-blue-600 text-white hover:bg-blue-500 shadow-sm shadow-blue-600/15 hover:shadow-blue-600/25',
  };

  const sizes = {
    default: 'h-10 px-5 rounded-xl text-sm',
    sm: 'h-9 rounded-lg px-3.5 text-xs',
    lg: 'h-12 rounded-2xl px-8 text-base',
    icon: 'h-10 w-10 rounded-xl',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant] || variants.default} ${sizes[size] || sizes.default} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Input = ({ className = '', ...props }) => {
  return (
    <input
      className={`flex h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all ${className}`}
      {...props}
    />
  );
};

export const Label = ({ className = '', children, ...props }) => {
  return (
    <label
      className={`text-sm font-medium leading-none text-slate-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}
      {...props}
    >
      {children}
    </label>
  );
};

export const Badge = ({ className = '', variant = 'default', children, ...props }) => {
  const baseStyles = 'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2';
  
  const variants = {
    default: 'border-transparent bg-emerald-100 text-emerald-800',
    secondary: 'border-transparent bg-slate-100 text-slate-800',
    outline: 'text-slate-600 border-slate-200',
    destructive: 'border-transparent bg-rose-100 text-rose-800',
    buyer: 'border-transparent bg-blue-100 text-blue-800',
    warning: 'border-transparent bg-amber-100 text-amber-800',
  };

  return (
    <span className={`${baseStyles} ${variants[variant] || variants.default} ${className}`} {...props}>
      {children}
    </span>
  );
};

export const Alert = ({ className = '', variant = 'default', children, ...props }) => {
  const baseStyles = 'relative w-full rounded-xl border p-4 [&>svg~pre]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-slate-950';
  
  const variants = {
    default: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    destructive: 'bg-rose-50 text-rose-900 border-rose-200 [&>svg]:text-rose-900',
    info: 'bg-blue-50 text-blue-900 border-blue-200',
    warning: 'bg-amber-50 text-amber-900 border-amber-200',
  };

  return (
    <div
      role="alert"
      className={`${baseStyles} ${variants[variant] || variants.default} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const AlertTitle = ({ className = '', children, ...props }) => {
  return (
    <h5 className={`mb-1 font-display font-semibold leading-none tracking-tight ${className}`} {...props}>
      {children}
    </h5>
  );
};

export const AlertDescription = ({ className = '', children, ...props }) => {
  return (
    <div className={`text-sm [&_p]:leading-relaxed opacity-90 ${className}`} {...props}>
      {children}
    </div>
  );
};
