import { LogOut, User } from "lucide-react";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginIcon({
  isOpen = false,
  onToggle,
  onClose,
  onLogout,
}) {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event) => {
      if (!dropdownRef.current?.contains(event.target)) {
        onClose?.();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLogout = async () => {
    if (onLogout) {
      await onLogout();
    }
    onClose?.();
    navigate("/login");
  };

  return (
    <div
      ref={dropdownRef}
      className="relative ml-auto mr-10 flex items-center justify-end text-[#608e97]"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="cursor-pointer rounded-md p-2 transition-colors hover:bg-[#edf3f4]"
      >
        <User className="h-5 w-5" strokeWidth={2.5} />
      </button>

      {isOpen ? (
        <div
          role="menu"
          className="absolute right-0 top-10 min-w-36 overflow-hidden rounded-lg border border-[#d8e1e4] bg-white py-1 shadow-lg"
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-[#b14632] transition-colors hover:bg-[#fef1ee]"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      ) : null}
    </div>
  );
}
