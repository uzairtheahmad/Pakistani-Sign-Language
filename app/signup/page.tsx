import SignLangBrand from "@/components/brand/SignLangBrand";
import AuthSlideshow from "@/components/auth/AuthSlideshow";
import SignupForm from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:block h-screen">
        <AuthSlideshow />
      </div>

      <div className="flex items-center justify-center bg-canvas px-8 py-12">
        <div className="w-full max-w-sm flex flex-col items-center">
          <SignLangBrand />

          <SignupForm />
        </div>
      </div>
    </div>
  );
}
