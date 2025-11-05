import { SignIn, SignUp } from "@clerk/react-router";

// Sign in page
export function SignInPage() {
  return (
    <div style={{ minHeight: "70vh", display: "grid", placeItems: "center", background: "#f7f7fb", padding: 24 }}>
      <SignIn
        signUpUrl="/sign-up"
        forceRedirectUrl="/dashboard"
      />
    </div>
  );
}

// Sign up page
export function SignUpPage() {
  return (
    <div style={{ minHeight: "70vh", display: "grid", placeItems: "center", background: "#f7f7fb", padding: 24 }}>
      <SignUp
        signInUrl="/sign-in"
        forceRedirectUrl="/dashboard"
      />
    </div>
  );
}
