import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

type ButtonProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: 'primary' | 'secondary' | 'text';
  className?: string;
  download?: boolean;
  external?: boolean;
};

const Button: React.FC<ButtonProps> = ({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  download = false,
  external = false,
}) => {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink';
  const variants = {
    primary: 'bg-accent text-white hover:bg-blue-500 hover:shadow-glow',
    secondary: 'border border-white/10 bg-white/[0.03] text-white hover:border-white/20 hover:bg-white/[0.07]',
    text: 'px-0 text-slate-300 hover:text-white',
  };
  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) return <Link className={classes} to={to}>{children}</Link>;
  if (href) {
    return (
      <a className={classes} href={href} download={download || undefined}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}>
        {children}
      </a>
    );
  }
  return <button className={classes}>{children}</button>;
};

export default Button;
