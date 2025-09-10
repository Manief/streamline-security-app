import { RegisterForm } from "@/components/auth/register-form";
import { PublicPageLayout } from "@/components/public-page-layout";

export default function RegisterPage() {
  return (
    <PublicPageLayout>
      <div className="container flex flex-1 items-center justify-center py-20">
        <RegisterForm />
      </div>
    </PublicPageLayout>
  );
}
