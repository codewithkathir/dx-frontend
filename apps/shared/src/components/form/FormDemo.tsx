import { useState, useCallback } from "react";
import { HiMail, HiUser } from "react-icons/hi";
import { DateRange } from "react-day-picker";
import MaterialInput from "./MaterialInput";
import MaterialTextarea from "./MaterialTextarea";
import MaterialCheckbox from "./MaterialCheckbox";
import MaterialRadioGroup from "./MaterialRadioGroup";
import MaterialDate from "./MaterialDate";
import MaterialFile from "./MaterialFile";
import '@apps/shared/src/components/form/form.css' 
import MaterialDateRangePicker from "./MaterialDateRangePicker";
export default function FullForm() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [gender, setGender] = useState("");
  const [range, setRange] = useState<DateRange | undefined>();
  const [genderTouched, setGenderTouched] = useState(false);
  const emailError = email && !email.includes("@");
  const [file, setFile] = useState<File | null>(null);
  const [files, setFiles] = useState<File[] | null>(null);
  const [title, setTitle] = useState("");
  const [titleStatus, setTitleStatus] = useState<"default" | "error" | "success">("default");

  // 🟢 Field WITHOUT validation
  const [note, setNote] = useState("");

  // 🔍 Validation logic
  const validateTitle = (value: string) => {
    if (!value.trim()) {
      setTitleStatus("error");
    } else if (value.length < 5) {
      setTitleStatus("error");
    } else {
      setTitleStatus("success");
    }
  };
  return (
    <form className="max-w-md space-y-6">
      <MaterialInput
        id="email"
        type="email"
        placeholder="Email"
        value={email}
        onChange={useCallback((e) => setEmail(e.target.value), [])}
        icon={<HiMail className="h-5 w-5" />}
        // status={emailError ? "error" : email ? "success" : "default"}
        // errorText={emailError ? "Invalid email" : ""}
        helperText="example@gmail.com"
      />

      <MaterialInput
        id="username"
        placeholder="Username"
        value={username}
        onChange={useCallback((e) => setUsername(e.target.value), [])}
        icon={<HiUser className="h-5 w-5" />}
        helperText="Unique name"
      />

<MaterialRadioGroup
  id="gender"
  label="Gender"
  options={["Male", "Female", "Other"]}
  value={gender}
  onChange={(v) => {
    setGender(v); 
    if (!genderTouched) setGenderTouched(true);
  }} 
  status={genderTouched && !gender ? "error" : undefined}
  errorText={!gender && genderTouched ? "Please select a gender" : ""}
  helperText="This field is required"
/>

<MaterialInput
        id="title"
        value={title}
        placeholder="Title (min 5 chars)"
        // status={titleStatus}
        // errorText="Title must be at least 5 characters"
        helperText="This field is required"
        onChange={(e) => {
          const val = e.target.value;
          setTitle(val);
          validateTitle(val);  
        }}
                 icon={<HiMail className="h-5 w-5" />}

      />

      {/* 🚫 NO VALIDATION */}
      <MaterialTextarea
        id="note"
        value={note}
        placeholder="Optional note (no validation)"
        onChange={(e) => setNote(e.target.value)}
      />

      <button
        type="submit"
        className="
          w-full rounded-lg bg-brand py-2.5
          text-white font-medium
          hover:bg-brand-dark transition
        "
      >
        Submit
      </button>
    </form>
  );
}
