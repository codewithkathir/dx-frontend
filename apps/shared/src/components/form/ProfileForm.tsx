// import { HiMail, HiUser } from "react-icons/hi";
// import MaterialInput from "./MaterialInput";
// import MaterialTextarea from "./MaterialTextarea";
// import MaterialCheckbox from "./MaterialCheckbox";
// import MaterialRadioGroup from "./MaterialRadioGroup";
// import Button from "../ui/ReusableButton";
// import {login} from "../../../../admin/src/services/data.services";

// import { useAppDispatch, useAppSelector } from "@src/store/hooks";
// import { updateField, resetForm } from "@src/store/slices/formSlice";

// const isValidEmail = (v: string) =>
//   /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// const isValidUsername = (v: string) => v.length >= 3;
// const isValidBio = (v: string) => v.length >= 10;

// export default function ProfileForm() {
//   const dispatch = useAppDispatch();
//   const form = useAppSelector((state) => state.form);

//   const setField =
//     <K extends keyof typeof form>(field: K) =>
//     (value: (typeof form)[K]) =>
//       dispatch(updateField({ field, value }));

//   const handleSubmit = () => {
//     console.log("Form Data 👉", form);
//     login({
//         email: "test@mail.com",
//         password: "123456",
//       })
//   };

//   return (
//     <div className="space-y-6 max-w-md">
//       {/* Email */}
//       <div>{form.fullname}</div>
//       <MaterialInput
//         id="email"
//         placeholder="Email"
//         type="email"
//         value={form.email}
//         onChange={(e) => setField("email")(e.target.value)}
//         icon={<HiMail className="h-5 w-5" />}
//         validate={isValidEmail}
//         errorMessage="Invalid email"
//         helperText="example@gmail.com"
//       />

//       {/* Username */}
//       <MaterialInput
//         id="username"
//         placeholder="Username"
//         value={form.username}
//         onChange={(e) => setField("username")(e.target.value)}
//         icon={<HiUser className="h-5 w-5" />}
//         validate={isValidUsername}
//         errorMessage="Minimum 3 characters"
//         helperText="Required"
//       />

//       {/* Fullname */}
//       <MaterialInput
//         id="fullname"
//         placeholder="Fullname"
//         value={form.fullname}
//         onChange={(e) => setField("fullname")(e.target.value)}
//         icon={<HiUser className="h-5 w-5" />}
//         helperText="Optional"
//       />

//       {/* Bio */}
//       <MaterialTextarea
//         id="bio"
//         placeholder="Bio"
//         value={form.bio}
//         onChange={(e) => setField("bio")(e.target.value)}
//         validate={isValidBio}
//         errorMessage="Minimum 10 characters"
//         helperText="Tell us about yourself"
//       />

//       {/* Remark */}
//       <MaterialTextarea
//         id="remark"
//         placeholder="Remark"
//         value={form.remark}
//         onChange={(e) => setField("remark")(e.target.value)}
//         helperText="Optional"
//       />

//       {/* Subscribe */}
//       <MaterialCheckbox
//         label="Subscribe to newsletter"
//         checked={form.subscribe}
//         onChange={setField("subscribe")}
//         helperText="Optional"
//       />

//       {/* Agree */}
//       <MaterialCheckbox
//         label="I agree to terms & conditions"
//         checked={form.agree}
//         onChange={setField("agree")}
//         validate={(v) => v === true}
//         errorMessage="You must agree"
//         helperText="Required"
//       />

//       {/* Gender */}
//       <MaterialRadioGroup
//         id="gender"
//         label="Gender"
//         value={form.gender}
//         onChange={setField("gender")}
//         options={["Male", "Female", "Other"]}
//         validate={(v) => !!v}
//         errorMessage="Please select one"
//         helperText="Required"
//       />

//       {/* Theme */}
//       <MaterialRadioGroup
//         id="theme"
//         label="Theme Preference"
//         value={form.theme}
//         onChange={setField("theme")}
//         options={["Light", "Dark"]}
//         helperText="Optional"
//       />

//       {/* Buttons */}
//       <div className="flex gap-3">
//         <Button
//           label="Submit"
//           variant="primary"
//           onClick={handleSubmit}
//         />

//         <Button
//           label="Reset"
//           variant="secondary"
//           onClick={() => dispatch(resetForm())}
//         />
//       </div>
//     </div>
//   );
// }
