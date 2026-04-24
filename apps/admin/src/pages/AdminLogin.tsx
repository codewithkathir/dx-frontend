import { useState } from "react";
import { HiMail, HiOutlineLockClosed } from "react-icons/hi";
import MaterialInput from "@apps/shared/src/components/form/MaterialInput";
import MaterialCheckbox from "@apps/shared/src/components/form/MaterialCheckbox";
import Button from "@apps/shared/src/components/ui/ReusableButton";
import { useToast } from "@apps/shared/src/components/toast/ToastProvider";
import { login } from "@apps/admin/src/services/data.services";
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

export default function AdminLogin() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [submitTouched, setSubmitTouched] = useState(false);

  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
    type: 1,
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

    try {
      const response = await login({
        email: form.email,
        password: form.password,
        type: 1,
      });

      const { valid, message, data } = response;

      if (valid) {
        dispatch(setAuth({ user: data }));
        saveAuth(data);
        showToast(message, "success");
        navigate("/admin/dashboard");
      } else {
        showToast(message, "error");
      }
    } catch {
      showToast("Login failed", "error");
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

        {/* RIGHT – LOGIN CARD */}
        <div className="flex justify-center">
          <div className="w-full max-w-md bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-10 space-y-8">

            <div className="text-center">
              <h1 className="text-3xl font-extrabold text-gray-900">
                Admin Login
              </h1>
              <p className="text-gray-500 mt-2">
                Enter your credentials to access your dashboard
              </p>
            </div>

            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                handleLogin();
              }}
            >
              {/* EMAIL */}
              <MaterialInput
                id="email"
                type="email"
                placeholder="admin@example.com"
                value={form.email}
                onChange={(e) => setField("email")(e.target.value)}
                icon={<HiMail className="h-5 w-5 text-gray-400" />}
                validate={isValidEmail}
                errorMessage="Invalid email address"
                forceTouch={submitTouched}
              />


              {/* PASSWORD */}
              <MaterialInput
                id="password"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setField("password")(e.target.value)}
                icon={<HiOutlineLockClosed className="h-5 w-5 text-gray-400" />}
                validate={(v) => v.trim().length > 0}
                errorMessage="Password is required"
                forceTouch={submitTouched}
              />


              {/* OPTIONS */}
              <div className="flex items-center justify-between text-sm">
                <MaterialCheckbox
                  label="Remember me"
                  checked={form.remember}
                  onChange={setField("remember")}
                />
                <a
                  href="/admin/forgot-password"
                  className="text-blue-600 hover:underline font-medium"
                >
                  Forgot password?
                </a>
              </div>

              {/* BUTTON */}
              <Button
                label="Sign In"
                variant="primary"
                className="w-full py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-blue-500/50 transition"
                onClick={handleLogin}
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
