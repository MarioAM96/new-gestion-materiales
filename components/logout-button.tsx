"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "@heroui/button";
import { logout, isAuthenticated } from "@/services/auth";

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout();
      setIsLoggedIn(false);
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  const pathname = usePathname();

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    let mounted = true;
    const check = async () => {
      const ok = await isAuthenticated();
      if (mounted) setIsLoggedIn(ok);
    };
    check();
    const onStorage = () => check();
    window.addEventListener('storage', onStorage);
    return () => {
      mounted = false;
      window.removeEventListener('storage', onStorage);
    };
  }, [pathname]);

  if (!isLoggedIn) return null;

  return (
    <Button onClick={handleLogout} className="ml-2" variant="faded" disabled={loading}>
      {loading ? 'Saliendo...' : 'Salir'}
    </Button>
  );
}
