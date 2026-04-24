import { useState } from "react";
import { HiMail } from "react-icons/hi";
import MaterialInput from "@apps/shared/src/components/form/MaterialInput";
import Button from "@apps/shared/src/components/ui/ReusableButton";
import { useToast } from "@apps/shared/src/components/toast/ToastProvider";
import { forgotPassword } from "@apps/admin/src/services/data.services";
import { useNavigate } from "react-router-dom";

const isValidEmail = (v: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function AdminForgotPassword() {
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [submitTouched, setSubmitTouched] = useState(false);

  const isFormValid = isValidEmail(email);

  const handleSubmit = async () => {
    setSubmitTouched(true);
    if (!isFormValid) return;

    try {
      const response = await forgotPassword({ email });
      const { valid, message } = response;

      if (valid) {
        showToast(message, "success");
        navigate("/admin");
      } else {
        showToast(message, "error");
      }
    } catch {
      showToast("Failed to send reset link", "error");
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT – IMAGE SLIDER */}
        <div className="relative hidden md:block group">
          <div className="relative overflow-hidden rounded-3xl shadow-2xl h-[520px]">

            <div className="absolute inset-0 slide slide-1">
              <img
                src="https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute bottom-8 left-8 text-white">
                <h2 className="text-3xl font-bold">Welcome Back</h2>
                <p className="text-sm opacity-90">Secure admin access</p>
              </div>
            </div>

            <div className="absolute inset-0 slide slide-2">
              <img
                src="https://images.unsplash.com/photo-1556761175-4b46a572b786"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute bottom-8 left-8 text-white">
                <h2 className="text-3xl font-bold">Manage Everything</h2>
                <p className="text-sm opacity-90">Powerful admin tools</p>
              </div>
            </div>

            <div className="absolute inset-0 slide slide-3">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute bottom-8 left-8 text-white">
                <h2 className="text-3xl font-bold">Fast & Secure</h2>
                <p className="text-sm opacity-90">Built for performance</p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT – FORM */}
        <div className="flex justify-center">
          <div className="w-full max-w-md bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-10 space-y-8">

            <div className="text-center">
              <h1 className="text-3xl font-extrabold text-gray-900">
                Forgot Password
              </h1>
              <p className="text-gray-500 mt-2">
                Enter your email to receive a reset link
              </p>
            </div>

            <MaterialInput
              id="email"
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<HiMail className="h-5 w-5 text-gray-400" />}
              validate={isValidEmail}
              errorMessage="Invalid email address"
              forceTouch={submitTouched}
            />

            <Button
              label="Send Reset Link"
              variant="primary"
              className="w-full py-3 text-lg font-semibold rounded-xl shadow-lg"
              onClick={handleSubmit}
            />

          </div>
        </div>

      </div>
    </section>
  );
}
