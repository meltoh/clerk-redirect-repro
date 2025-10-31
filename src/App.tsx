import { Routes, Route, Navigate, Link } from "react-router-dom";
import { useAuth, SignedIn, SignedOut } from "@clerk/clerk-react";
import { SignInPage, SignUpPage } from "./auth";

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isLoaded, isSignedIn } = useAuth();
  if (!isLoaded) return null;
  if (!isSignedIn) return <Navigate to="/sign-in" replace />;
  return <>{children}</>;
}

function Home() {
  return (
    <div style={{ padding: 24 }}>
      <h1>Public Home</h1>
      <p><Link to="/dashboard">Go to dashboard</Link></p>
      <SignedOut>
        <p>
          <Link to="/sign-in">Sign in</Link> or <Link to="/sign-up">Sign up</Link>
        </p>
      </SignedOut>
    </div>
  );
}

function Dashboard() {
  return (
    <div style={{ padding: 24 }}>
      <h1>Dashboard</h1>
      <p>Protected content.</p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sign-in" element={<SignInPage />} />
      <Route path="/sign-up" element={<SignUpPage />} />
      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
