"use client";

import { useState, useEffect } from "react";

export const useTimer = (initialMinutes: number = 25) => {
  const [minutes, setMinutes] = useState(initialMinutes);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive) {
      // 1. Sayaç aktifse her 1 saniyede (1000ms) bir bu kod çalışır.
      interval = setInterval(() => {
        if (seconds > 0) {
          // Saniye 0'dan büyükse sadece saniyeyi azalt
          setSeconds((prev) => prev - 1);
        } else if (seconds === 0) {
          if (minutes === 0) {
            // Süre bitti! Sayacı durdur.
            setIsActive(false);
            clearInterval(interval!);
          } else {
            // Dakika varsa, dakikayı azalt ve saniyeyi 59 yap
            setMinutes((prev) => prev - 1);
            setSeconds(59);
          }
        }
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      // Aktif değilse (Pause durumunda) sayacı durdur
      if (interval) clearInterval(interval);
    }

    // Temizlik: Component ekrandan kalkarsa sayacı sil
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds, minutes]); // Bu değerler değişince Effect tetiklenir veya temizlenir

  
  // Dışarıya açtığımız fonksiyonlar (Kumanda düğmeleri gibi)
  const start = () => setIsActive(true);
  
  const pause = () => setIsActive(false);

  const reset = () => {
    setIsActive(false);
    setMinutes(initialMinutes);
    setSeconds(0);
  };

  // Bu değerleri bileşenlerde kullanacağız
  return { minutes, seconds, isActive, start, pause, reset };
};
