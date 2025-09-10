import { Shield } from 'lucide-react';
import Link from 'next/link';

export function Logo({ abbreviated = false }: { abbreviated?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 overflow-hidden">
      <Shield className="h-7 w-7 text-primary flex-shrink-0" />
      <span className="text-xl font-bold text-foreground truncate group-data-[collapsible=icon]:hidden">
        {abbreviated ? 'SSO' : 'StreamlineSecurityOperations'}
      </span>
    </Link>
  );
}
