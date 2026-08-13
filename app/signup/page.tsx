import SignLangBrand from "@/components/brand/SignLangBrand";
import AuthSlideshow from "@/components/auth/AuthSlideshow";
import SignupForm from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <div className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-2">
      <div className="hidden h-screen lg:block">
        <AuthSlideshow />
      </div>

      <div className="flex items-center justify-center px-8 py-16">
        <div className="flex w-full max-w-sm flex-col items-center">
          <SignLangBrand />

          <SignupForm />
        </div>
      </div>
    </div>
  );
}
