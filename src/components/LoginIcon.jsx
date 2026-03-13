import { User } from "lucide-react";

export default function LoginIcon({ isDropDownOpen = false }) {
  return (
    <div className="flex items-center justify-end text-[#608e97] ml-auto mr-10">
      <div className="relative inline-block">
        <button type="button" className="cursor-pointer">
          <User className="h-5 w-5" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
