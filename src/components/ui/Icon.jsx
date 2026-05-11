import * as Icons from 'lucide-react';

export default function Icon({ name, size = 20, className = "" }) {
  const LucideIcon = Icons[name];
  if (!LucideIcon) {
    return <Icons.Package size={size} className={className} />;
  }
  return <LucideIcon size={size} className={className} />;
}
