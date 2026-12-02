import { Suspense } from "react";
import AuthForm from "../components/Auth/AuthForm";
import AuthSkeleton from "../components/skeletons/AuthSkeleton";

function Auth() {
  return (
    <Suspense fallback={<AuthSkeleton />}>
      <main className="w-screen h-screen flex items-center justify-center bg-slate-100">
        <AuthForm />
      </main>
    </Suspense>
  );
}

export default Auth;
