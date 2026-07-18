"use client";

import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { X } from "lucide-react";
import { Typography } from "../ui/Typography";

export function BirthdayEvent() {
  const [showEvent, setShowEvent] = useState(false);

  useEffect(() => {
    // Cek apakah hari ini 15 Juli
    const today = new Date();
    const isJuly15 = today.getMonth() === 6 && today.getDate() === 15;

    // Untuk keperluan testing, kita bisa biarkan `isJuly15` aktif atau di-bypass sementara,
    // namun kode production akan benar-benar bergantung pada tanggal 15 Juli.
    if (isJuly15) {
      // Delay sedikit agar muncul setelah preloader selesai (sekitar 4 detik)
      const timer = setTimeout(() => {
        setShowEvent(true);
        fireConfetti();
        document.body.style.overflow = "hidden"; // Kunci scroll saat modal muncul
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, []);

  const fireConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 2000 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  const handleClose = () => {
    setShowEvent(false);
    document.body.style.overflow = "";
  };

  const handleSayHappyBirthday = () => {
    // Ganti dengan nomor WhatsApp asli
    const waNumber = ""; 
    const text = encodeURIComponent("Halo Riziq, selamat ulang tahun!");
    const waUrl = `https://wa.me/${waNumber}?text=${text}`;
    window.open(waUrl, "_blank");
    handleClose();
  };

  if (!showEvent) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md animate-in fade-in duration-500"
        onClick={handleClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-lg bg-[#111] border border-white/10 rounded-2xl p-8 md:p-12 text-center shadow-2xl animate-in zoom-in-95 duration-500">
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-white/40 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-6xl mb-6 animate-bounce">🎂</div>
        
        <Typography variant="h3" className="text-white mb-4">
          Secret Event!
        </Typography>
        
        <p className="text-white/70 text-lg mb-8 leading-relaxed">
          Hari ini Riziq Fahrezzi ultah, mau ucapkan?
        </p>

        <div className="flex flex-col gap-3">
          <button 
            onClick={handleSayHappyBirthday}
            className="w-full py-4 bg-white text-black font-medium rounded-xl hover:bg-white/90 transition-all hover:scale-[1.02] active:scale-95"
          >
            Ya, mau ucapkan 🎉
          </button>
          
          <button 
            onClick={handleClose}
            className="w-full py-4 text-white/50 hover:text-white font-medium transition-colors"
          >
            Nanti saja
          </button>
        </div>
      </div>
    </div>
  );
}
