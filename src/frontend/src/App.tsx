import { useState } from 'react';
import { useAdminAuth } from './hooks/useAdminAuth';
import { ProductGrid } from './components/ProductGrid';
import { AdminSection } from './components/AdminSection';
import { AdminTokenModal } from './components/AdminTokenModal';
import { Toaster } from './components/ui/sonner';
import { ThemeProvider } from 'next-themes';
import { ShieldCheck, Store } from 'lucide-react';

function App() {
  const { isAdmin } = useAdminAuth();
  const [showAdmin, setShowAdmin] = useState(false);
  const [showTokenModal, setShowTokenModal] = useState(false);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="min-h-screen flex flex-col bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Store className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold text-foreground">Bhadani Store</h1>
              </div>
              <div className="flex items-center gap-3">
                {isAdmin ? (
                  <button
                    onClick={() => setShowAdmin(!showAdmin)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                  >
                    <ShieldCheck className="h-5 w-5" />
                    {showAdmin ? 'View Store' : 'Admin Panel'}
                  </button>
                ) : (
                  <button
                    onClick={() => setShowTokenModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
                  >
                    <ShieldCheck className="h-5 w-5" />
                    Admin
                  </button>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 container mx-auto px-4 py-8">
          {isAdmin && showAdmin ? (
            <AdminSection />
          ) : (
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-foreground mb-2">Our Products</h2>
                <p className="text-muted-foreground">Browse our collection of quality products</p>
              </div>
              <ProductGrid />
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-border bg-card mt-auto">
          <div className="container mx-auto px-4 py-6">
            <div className="text-center text-sm text-muted-foreground">
              <p>
                © {new Date().getFullYear()} Bhadani Store. Built with ❤️ using{' '}
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                    typeof window !== 'undefined' ? window.location.hostname : 'bhadani-store'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </footer>

        <AdminTokenModal 
          open={showTokenModal} 
          onOpenChange={setShowTokenModal}
        />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
