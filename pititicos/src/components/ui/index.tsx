import React from "react";

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function PrimaryButton({ href, children, className = "", ...props }: ButtonProps) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 px-6 h-12 bg-purple text-white font-body font-semibold text-base leading-6 rounded-2xl shadow-[0_10px_30px_-12px_rgba(var(--brand-shadow-rgb),0.55)] hover:bg-purple-hover transition-all active:scale-[0.98] ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

export function GhostButton({ href, children, className = "", ...props }: ButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 px-6 h-12 bg-white/75 border border-[var(--brand-border)] backdrop-blur-[8px] text-purple-deep font-body font-semibold text-base leading-6 rounded-2xl hover:bg-lavender-soft transition-all active:scale-[0.98] ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

export function WhatsAppIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M13.1025 10.785C12.8775 10.6725 11.7825 10.1325 11.58 10.0575C11.3775 9.98252 11.2275 9.94502 11.0775 10.17C10.9275 10.395 10.5 10.8975 10.3725 11.0475C10.245 11.1975 10.11 11.2125 9.885 11.1C9.66 10.9875 8.94 10.755 8.085 9.99002C7.4175 9.39752 6.9675 8.66252 6.84 8.43752C6.7125 8.21252 6.825 8.09252 6.9375 7.98002C7.035 7.88252 7.1625 7.71752 7.275 7.59002C7.3875 7.46252 7.425 7.36502 7.5 7.21502C7.575 7.06502 7.5375 6.93752 7.485 6.82502C7.4325 6.71252 6.9825 5.61002 6.795 5.16002C6.615 4.72502 6.4275 4.78502 6.2925 4.77752H5.865C5.715 4.77752 5.475 4.83002 5.265 5.05502C5.055 5.28002 4.4775 5.82002 4.4775 6.93002C4.4775 8.04002 5.28 9.10502 5.3925 9.25502C5.505 9.40502 6.9675 11.655 9.2025 12.6225C9.735 12.855 10.1475 12.99 10.47 13.095C11.0025 13.26 11.49 13.2375 11.8725 13.185C12.3 13.1175 13.1925 12.645 13.38 12.1275C13.5675 11.6025 13.5675 11.16 13.5075 11.0625C13.455 10.965 13.305 10.9125 13.08 10.8L13.1025 10.785ZM9.03 1.50002C4.935 1.50002 1.5975 4.83752 1.5975 8.93252C1.5975 10.245 1.9425 11.52 2.5875 12.645L1.5 16.5L5.4375 15.465C6.53801 16.0698 7.77427 16.3847 9.03 16.38H9.0375C13.1325 16.38 16.4625 13.0425 16.4625 8.94752C16.4625 6.96002 15.69 5.09252 14.2875 3.69002C13.6004 2.99424 12.7817 2.44225 11.879 2.06625C10.9763 1.69025 10.0078 1.49776 9.03 1.50002Z"
        fill="currentColor"
      />
    </svg>
  );
}
