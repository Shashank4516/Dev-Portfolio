import { Suspense, type ReactNode } from "react";

import { LoginForm } from "@/components/admin/login-form";

export default function AdminLoginPage(): ReactNode {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <LoginForm />
    </Suspense>
  );
}
