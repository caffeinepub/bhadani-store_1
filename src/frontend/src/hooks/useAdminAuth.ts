import { useEffect, useState } from 'react';

const ADMIN_TOKEN_KEY = 'caffeineAdminToken';

export function useAdminAuth() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminToken, setAdminTokenState] = useState<string | null>(null);

  useEffect(() => {
    const checkAdminToken = () => {
      // Check URL hash for admin token (priority)
      const hash = window.location.hash;
      const match = hash.match(/caffeineAdminToken=([^&]+)/);
      
      if (match && match[1]) {
        const token = match[1];
        setAdminTokenState(token);
        setIsAdmin(true);
        // Store in sessionStorage for persistence during session
        sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
      } else {
        // Check sessionStorage for existing token
        const storedToken = sessionStorage.getItem(ADMIN_TOKEN_KEY);
        if (storedToken) {
          setAdminTokenState(storedToken);
          setIsAdmin(true);
        }
      }
    };

    checkAdminToken();

    // Listen for hash changes
    window.addEventListener('hashchange', checkAdminToken);
    return () => window.removeEventListener('hashchange', checkAdminToken);
  }, []);

  const setAdminToken = (token: string): boolean => {
    // Validate token is not empty
    if (!token || !token.trim()) {
      return false;
    }

    // Store the token
    const trimmedToken = token.trim();
    sessionStorage.setItem(ADMIN_TOKEN_KEY, trimmedToken);
    setAdminTokenState(trimmedToken);
    setIsAdmin(true);
    
    return true;
  };

  const clearAdmin = () => {
    setIsAdmin(false);
    setAdminTokenState(null);
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  };

  return { isAdmin, adminToken, setAdminToken, clearAdmin };
}
