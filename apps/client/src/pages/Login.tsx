import { useState } from "react";
import { HiMail, HiOutlineLockClosed } from "react-icons/hi";
import MaterialInput from "@shared/src/components/form/MaterialInput";
import MaterialCheckbox from "@shared/src/components/form/MaterialCheckbox";
import Button from "@shared/src/components/ui/ReusableButton";
import { useToast } from "@shared/src/components/toast/ToastProvider";
import { clientLogin } from "@apps/client/src/services/data.services";
import { useNavigate } from "react-router-dom";
import { setAuth } from "@src/store/slices/authSlice";
import { useAppDispatch } from "@src/store/hooks"; 
import { saveAuth } from "@shared/src/utils/auth/authStorage";

const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

interface LoginForm {
  email: string;
  password: string;
  type: number;
  remember: boolean;
}

export default function ClientLogin() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [submitTouched, setSubmitTouched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
    type: 2, // Client type
    remember: false,
  });

  const isFormValid =
    isValidEmail(form.email) &&
    form.password.trim().length > 0;

  const setField =
    <K extends keyof LoginForm>(field: K) =>
      (value: LoginForm[K]) => {
        setForm((prev) => ({ ...prev, [field]: value }));
      };

  const handleLogin = async () => {
    setSubmitTouched(true);
    if (!isFormValid) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await clientLogin({
        email: form.email,
        password: form.password,
      });

      const { valid, message, data } = response;

      if (valid) {
        dispatch(setAuth({ user: data }));
        saveAuth(data);
        showToast(message, "success");
        navigate("/");
      } else {
        showToast(message, "error");
      }
    } catch (error: any) {
      showToast(error?.message || "Login failed", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT - IMAGE SLIDER */}
        <div className="relative hidden md:block group">
          <div className="relative overflow-hidden rounded-3xl shadow-2xl h-[520px]">

            <div className="absolute inset-0 slide slide-1">
              <img
                src="https://images.unsplash.com/photo-1556761175-4b46a572b786"
                alt="Client workspace"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <h2 className="text-4xl font-bold mb-2">Client Portal</h2>
                <p className="text-lg opacity-90">Manage your projects efficiently</p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT - LOGIN FORM */}
        <div className="w-full max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to your client account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* EMAIL */}
            <MaterialInput
              id="email"
              type="email"
              placeholder="client@example.com"
              value={form.email}
              onChange={(e) => setField("email")(e.target.value)}
              icon={<HiMail className="h-5 w-5 text-gray-400" />}
              validate={isValidEmail}
              errorMessage="Invalid email address"
              forceTouch={submitTouched}
              disabled={isLoading}
            />

            {/* PASSWORD */}
            <MaterialInput
              id="password"
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) => setField("password")(e.target.value)}
              icon={<HiOutlineLockClosed className="h-5 w-5 text-gray-400" />}
              validate={(v) => v.trim().length > 0}
              errorMessage="Password is required"
              forceTouch={submitTouched}
              disabled={isLoading}
            />

            {/* OPTIONS */}
            <div className="flex items-center justify-between text-sm">
              <MaterialCheckbox
                label="Remember me"
                checked={form.remember}
                onChange={setField("remember")}
              />
              <a
                href="/client/forgot-password"
                className="text-blue-600 hover:underline font-medium"
              >
                Forgot password?
              </a>
            </div>

            {/* BUTTON */}
            <Button
              label={isLoading ? "Signing in..." : "Sign In"}
              variant="primary"
              loading={isLoading}
              className="w-full py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-blue-500/50 transition"
            />
          </form>

          <div className="mt-8 text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <a href="/client/register" className="text-blue-600 hover:underline font-medium">
              Contact support
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
