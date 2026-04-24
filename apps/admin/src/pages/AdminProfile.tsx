import { useEffect, useState } from "react";
import {
  HiMail,
  HiUser,
  HiPhone,
  HiPencil,
  HiLockClosed,
} from "react-icons/hi";
import MaterialInput from "@apps/shared/src/components/form/MaterialInput";
import Button from "@apps/shared/src/components/ui/ReusableButton";
import { useToast } from "@apps/shared/src/components/toast/ToastProvider";
import { getProfile } from "@apps/admin/src/services/data.services";

interface Profile {
  id: number;
  full_name: string;
  email: string;
  phone?: string;
  profile_url?: string | null;
  role?: number;
}

export default function AdminProfile() {
  const { showToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);

  const [profile, setProfile] = useState<Profile | null>(null);

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  /* -------------------- API -------------------- */
  const fetchProfile = async () => {
    try {
      const res = await getProfile();
      if (res.valid) {
        setProfile(res.data);
      } else {
        showToast(res.message, "error");
      }
    } catch {
      showToast("Failed to load profile", "error");
    } finally {
      setLoading(false);
    }
  };

  /* -------------------- HANDLERS -------------------- */
  const handleChange = (key: keyof Profile, value: string) => {
    if (!profile) return;
    setProfile({ ...profile, [key]: value });
  };

  const handlePasswordChange = (
    key: keyof typeof passwords,
    value: string
  ) => {
    setPasswords((prev) => ({ ...prev, [key]: value }));
  };

  const handleImageChange = (file: File | null) => {
    if (!file || !profile) return;
    const preview = URL.createObjectURL(file);
    setProfile({ ...profile, profile_url: preview });
  };

  const handleSave = () => {
    if (passwords.new && passwords.new !== passwords.confirm) {
      showToast("Passwords do not match", "error");
      return;
    }

    showToast("Update Profile API coming next 🚀", "info");
  };

  /* -------------------- STATES -------------------- */
  if (loading) {
    return (
      <section className="max-w-6xl mx-auto p-6 text-center text-gray-500">
        Loading profile...
      </section>
    );
  }

  if (!profile) {
    return (
      <section className="max-w-6xl mx-auto p-6 text-center text-red-500">
        Profile not found
      </section>
    );
  }

  /* -------------------- UI -------------------- */
  return (
    <section className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* LEFT – PROFILE CARD */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-200 p-6 flex flex-col items-center">
          <div className="relative">
            <img
              src={
                profile.profile_url ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  profile.full_name
                )}`
              }
              className="h-32 w-32 rounded-full object-cover ring-4 ring-green-300"
            />

            {editMode && (
              <label className="absolute bottom-0 right-0 bg-gray-900 text-white p-2 rounded-full cursor-pointer shadow hover:bg-gray-800">
                <HiPencil className="h-4 w-4" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleImageChange(e.target.files?.[0] || null)
                  }
                />
              </label>
            )}
          </div>

          <h3 className="mt-4 text-lg font-semibold text-gray-900">
            {profile.full_name}
          </h3>

          <span className="mt-1 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
            {profile.role === 1 ? "Administrator" : "User"}
          </span>

          <div className="mt-6 w-full border-t border-gray-100 pt-4 text-center text-sm text-gray-500">
           <span className="font-bold"> Account Status: </span> <span className="text-green-600">Active</span>
          </div>
        </div>

        {/* RIGHT – DETAILS */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-200 p-8">

          {/* HEADER */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Profile Information
              </h2>
              <p className="text-sm text-gray-500">
                Manage your personal details
              </p>
            </div>

            {!editMode && (
              <Button
                label="Edit Profile"
                variant="secondary"
                onClick={() => setEditMode(true)}
              />
            )}
          </div>

          {/* PROFILE FORM */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <MaterialInput
              id="full_name"
              value={profile.full_name}
              placeholder="Full Name"
              icon={<HiUser className="h-5 w-5 text-gray-400" />}
              onChange={(e) =>
                handleChange("full_name", e.target.value)
              }
              disabled={!editMode}
              forceTouch
            />

            <MaterialInput
              id="email"
              value={profile.email}
              placeholder="Email"
              icon={<HiMail className="h-5 w-5 text-gray-400" />}
              disabled
              onChange={() => {}}
              forceTouch
            />

            <MaterialInput
              id="phone"
              value={profile.phone ?? ""}
              placeholder="Phone"
              icon={<HiPhone className="h-5 w-5 text-gray-400" />}
              onChange={(e) =>
                handleChange("phone", e.target.value)
              }
              disabled={!editMode}
              forceTouch
            />
          </div>

          {/* CHANGE PASSWORD */}
          <div className="mt-12">
            <div className="border border-gray-200 rounded-2xl p-6 bg-gray-50">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <HiLockClosed /> Change Password
                </h3>
                <p className="text-sm text-gray-500">
                  Leave blank if you don’t want to change password
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <MaterialInput
                  id="current_password"
                  type="password"
                  placeholder="Current password"
                  value={passwords.current}
                  onChange={(e) =>
                    handlePasswordChange("current", e.target.value)
                  }
                />

                <MaterialInput
                  id="new_password"
                  type="password"
                  placeholder="New password"
                  value={passwords.new}
                  onChange={(e) =>
                    handlePasswordChange("new", e.target.value)
                  }
                />

                <MaterialInput
                  id="confirm_password"
                  type="password"
                  placeholder="Confirm password"
                  value={passwords.confirm}
                  onChange={(e) =>
                    handlePasswordChange("confirm", e.target.value)
                  }
                />
              </div>
            </div>
          </div>

          {/* ACTION BAR */}
          {editMode && (
            <div className="flex justify-end gap-4 mt-10 border-t border-gray-100 pt-6">
              <Button
                label="Cancel"
                variant="secondary"
                onClick={() => {
                  setEditMode(false);
                  setPasswords({ current: "", new: "", confirm: "" });
                  fetchProfile();
                }}
              />
              <Button
                label="Save Changes"
                variant="primary"
                onClick={handleSave}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
