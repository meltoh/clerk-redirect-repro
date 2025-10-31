import { SignIn, SignUp } from "@clerk/clerk-react";

// Sign in page
export function SignInPage() {
  return (
    <div style={{ minHeight: "70vh", display: "grid", placeItems: "center", background: "#f7f7fb", padding: 24 }}>
      <SignIn
        routing="path"
        path="/sign-in"
        // show "Sign up" CTA that navigates to /sign-up
        signUpUrl="/sign-up"
      />
    </div>
  );
}

// Sign up page
export function SignUpPage() {
  return (
    <div style={{ minHeight: "70vh", display: "grid", placeItems: "center", background: "#f7f7fb", padding: 24 }}>
      <SignUp
        routing="path"
        path="/sign-up"
        // show "Sign in" CTA that navigates to /sign-in
        signInUrl="/sign-in"
      />
    </div>
  );
}
