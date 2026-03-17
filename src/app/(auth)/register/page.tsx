import { RegisterForm } from '@/features/tenant/components/register-form';

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 padding-x-base">
      <div className="w-full max-w-2xl">
        <RegisterForm />
      </div>
    </main>
  );
}