import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from '@clerk/clerk-react';
import App from './App.tsx';
import './index.css';

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

class RootErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: Error | null }
> {
  declare props: { children: React.ReactNode };
  state: { error: Error | null };

  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-[#fbfaf7] text-[#171713] flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-2xl border border-[#171713]/15 bg-[#fffaf2] p-6 space-y-3 shadow-sm">
            <h1 className="text-xl font-bold">App failed to initialize</h1>
            <p className="text-sm text-[#5f6058]">
              {this.state.error.message || 'An unexpected runtime error occurred.'}
            </p>
            <p className="text-xs text-[#77766f]">
              If deploying on Vercel, verify <code className="font-mono">VITE_CLERK_PUBLISHABLE_KEY</code> and{' '}
              <code className="font-mono">VITE_API_BASE_URL</code> are set in Project Environment Variables and redeploy.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

if (!PUBLISHABLE_KEY) {
  console.error(
    '[huddleup] VITE_CLERK_PUBLISHABLE_KEY is not set. Add it in Vercel Environment Variables or frontend/.env.'
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RootErrorBoundary>
      {PUBLISHABLE_KEY ? (
        <ClerkProvider
          publishableKey={PUBLISHABLE_KEY}
          afterSignOutUrl="/"
          signInUrl="/sign-in"
          signUpUrl="/sign-up"
        >
          <App />
        </ClerkProvider>
      ) : (
        <div className="min-h-screen bg-[#fbfaf7] text-[#171713] flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-2xl border border-[#171713]/15 bg-[#fffaf2] p-6 space-y-3 shadow-sm">
            <h1 className="text-xl font-bold">Missing Clerk Publishable Key</h1>
            <p className="text-sm text-[#5f6058]">
              Set <code className="font-mono">VITE_CLERK_PUBLISHABLE_KEY</code> (and{' '}
              <code className="font-mono">VITE_API_BASE_URL</code>) in your Vercel Project Settings → Environment
              Variables, then trigger a redeploy.
            </p>
          </div>
        </div>
      )}
    </RootErrorBoundary>
  </StrictMode>,
);
