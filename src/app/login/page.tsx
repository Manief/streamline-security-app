import { LoginForm } from "@/components/auth/login-form";
import { PublicPageLayout } from "@/components/public-page-layout";

export default function LoginPage() {
  return (
    <PublicPageLayout>
      <div className="container flex flex-1 items-center justify-center py-20">
        <LoginForm />
      </div>
    </PublicPageLayout>
  );
}
