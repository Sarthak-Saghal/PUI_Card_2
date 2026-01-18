import React, { useState } from "react";
import {
  Calendar,
  Star,
  MapPin,
  ShieldCheck,
  Video,
  Sparkles,
  MessageCircle
} from "lucide-react";

const EnhancedDoctorCard = () => {
  const [selectedSlot, setSelectedSlot] = useState(1);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#eef2ff] to-[#f8fafc] p-6">

      <div className="relative w-full max-w-[440px]">

        {/* Ambient orbs */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-indigo-300/40 blur-[90px] rounded-full" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-cyan-300/40 blur-[90px] rounded-full" />

        <div className="relative bg-white/75 backdrop-blur-2xl border border-white rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] overflow-hidden">

          {/* Header */}
          <div className="p-8 pb-6 flex justify-between items-start">

            {/* Avatar */}
            <div className="relative">
              <div className="absolute inset-0 rounded-[1.8rem] bg-gradient-to-tr from-indigo-500 via-cyan-400 to-purple-500 blur-sm" />
              <div className="relative w-24 h-24 rounded-[1.8rem] overflow-hidden border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400"
                  alt="Doctor"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Clean Online Indicator */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-md flex items-center gap-2 text-xs font-semibold text-emerald-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Online
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-col gap-2">
              <span className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-indigo-600 rounded-full">
                <ShieldCheck size={12} /> Verified
              </span>
              <span className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-indigo-700 bg-indigo-100 rounded-full">
                <Sparkles size={12} /> AI Trusted
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="px-8">
            <h3 className="text-2xl font-extrabold text-slate-900">
              Dr. Sarah <span className="text-indigo-600">Jenkins</span>
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Neurologist • Epilepsy Specialist
            </p>

            <div className="flex items-center gap-3 mt-3 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <MapPin size={12} /> New York
              </span>
              <span className="flex items-center gap-1">
                <Star size={12} className="text-amber-400 fill-amber-400" />
                4.9 (2.4k)
              </span>
            </div>
          </div>

          {/* Booking progress */}
          <div className="px-8 mt-6">
            <div className="flex justify-between text-[11px] font-bold text-slate-400 mb-1">
              <span>Today's bookings</span>
              <span>78%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full w-[78%] bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full" />
            </div>
          </div>

          {/* Slots */}
          <div className="px-8 mt-6 flex gap-3">
            {["09:30", "11:15", "14:45"].map((time, i) => (
              <button
                key={time}
                onClick={() => setSelectedSlot(i)}
                className={`flex-1 py-3 rounded-xl text-xs font-bold transition-colors ${
                  selectedSlot === i
                    ? "bg-indigo-600 text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-indigo-100"
                }`}
              >
                {time}
              </button>
            ))}
          </div>

          {/* Review */}
          <div className="px-8 mt-6">
            <div className="flex items-start gap-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl">
              <MessageCircle size={16} className="text-indigo-500 mt-0.5" />
              “Explains everything clearly and very calm. Highly recommended.”
            </div>
          </div>

          {/* Actions */}
          <div className="p-8 flex gap-3">
            <button className="flex-1 py-4 rounded-2xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition active:scale-95 flex items-center justify-center gap-2">
              <Calendar size={18} />
              Book Now
            </button>

            <button className="w-14 h-14 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 transition active:scale-95">
              <Video size={20} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EnhancedDoctorCard;
