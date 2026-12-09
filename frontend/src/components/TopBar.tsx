import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const WhatsAppIcon = () => (
  <svg
    viewBox="0 0 32 32"
    className="w-3.5 h-3.5 fill-current"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M16 2C8.268 2 2 8.268 2 16c0 2.723.774 5.268 2.112 7.426L2.052 30.08l6.837-2.016A13.914 13.914 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.568c-2.383 0-4.63-.687-6.54-1.875l-.468-.29-4.327 1.275 1.306-4.2-.305-.487A11.524 11.524 0 014.432 16c0-6.379 5.189-11.568 11.568-11.568S27.568 9.621 27.568 16 22.379 27.568 16 27.568zm6.347-8.665c-.348-.174-2.058-1.016-2.378-1.132-.32-.116-.552-.174-.785.174-.232.348-.9 1.132-1.103 1.364-.203.232-.406.261-.754.087-.348-.174-1.469-.541-2.798-1.727-1.034-.922-1.732-2.062-1.935-2.41-.203-.348-.022-.536.152-.709.157-.156.348-.406.522-.61.174-.203.232-.348.348-.58.116-.232.058-.435-.029-.61-.087-.174-.785-1.89-1.075-2.589-.283-.68-.57-.587-.785-.598-.203-.01-.435-.012-.667-.012s-.61.087-.928.435c-.32.348-1.22 1.194-1.22 2.912 0 1.718 1.25 3.379 1.424 3.611.174.232 2.459 3.755 5.957 5.267.832.36 1.482.576 1.988.737.836.265 1.596.228 2.197.138.67-.1 2.058-.841 2.348-1.653.29-.812.29-1.508.203-1.653-.087-.145-.319-.232-.667-.406z"/>
  </svg>
);

export default function TopBar() {
  return (
    <div className="site-topbar w-full bg-[#060A13] border-b border-white/8 text-[11px] sm:text-xs text-slate-300 py-2 px-5 sm:px-6 lg:px-8 z-50 relative">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center md:justify-between gap-y-1.5 gap-x-4">
        {/* Left Side: Address & Hours */}
        <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1">
          <div className="flex items-center gap-1.5 text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-[#0175ED] shrink-0" aria-hidden="true" />
            <span>Peshawar, Pakistan</span>
          </div>

          <span className="hidden sm:inline text-white/20" aria-hidden="true">/</span>

          <div className="flex items-center gap-1.5 text-slate-400">
            <Clock className="w-3.5 h-3.5 text-[#0175ED] shrink-0" aria-hidden="true" />
            <span>Mon – Sat: 9:00 AM – 6:00 PM</span>
          </div>
        </div>

        {/* Right Side: Phone, WhatsApp & Email */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-3.5 gap-y-1">
          <a
            href="tel:+923208334558"
            className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#0175ED] shrink-0" aria-hidden="true" />
            <span>+92 320 8334558</span>
          </a>

          <span className="text-white/20" aria-hidden="true">/</span>

          <a
            href="https://wa.me/923208334558"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <span className="text-[#0175ED]">
              <WhatsAppIcon />
            </span>
            <span>WhatsApp</span>
          </a>

          <span className="hidden sm:inline text-white/20" aria-hidden="true">/</span>

          <a
            href="mailto:Orvixstack@gmail.com"
            className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#0175ED] shrink-0" aria-hidden="true" />
            <span>Orvixstack@gmail.com</span>
          </a>
        </div>
      </div>
    </div>
  );
}
