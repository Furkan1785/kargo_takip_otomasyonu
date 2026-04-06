"use client";

import toast from "react-hot-toast";

export function SuccessToastButton({ 
  children, 
  message, 
  className 
}: { 
  children: React.ReactNode, 
  message: string, 
  className?: string 
}) {
  return (
    <button 
      className={className}
      onClick={() => toast.success(message)}
    >
      {children}
    </button>
  );
}

export function ScrollToButton({ 
  children, 
  targetId, 
  className 
}: { 
  children: React.ReactNode, 
  targetId: string, 
  className?: string 
}) {
  return (
    <button 
      className={className}
      onClick={() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      {children}
    </button>
  );
}
