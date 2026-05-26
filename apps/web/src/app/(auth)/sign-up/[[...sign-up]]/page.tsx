import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "radial-gradient(ellipse at 60% 0%, rgba(124,92,252,0.12) 0%, transparent 60%), var(--bg-base)",
      }}
    >
      <SignUp />
    </div>
  );
}
