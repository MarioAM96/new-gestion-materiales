"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "@heroui/button";
import { logout, getToken } from "@/services/auth";

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      logout();
      router.push('/login');
      setIsLoggedIn(false);
    } finally {
      setLoading(false);
    }
  };

  const pathname = usePathname();

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const check = () => setIsLoggedIn(Boolean(getToken()));
    check();
    const onStorage = () => check();
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [pathname]);

  if (!isLoggedIn) return null;

  return (
    <Button onClick={handleLogout} className="ml-2" variant="faded" disabled={loading}>
      {loading ? 'Saliendo...' : 'Salir'}
    </Button>
  );
}
