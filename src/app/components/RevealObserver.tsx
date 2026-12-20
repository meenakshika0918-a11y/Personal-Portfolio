"use client";

import { useEffect } from "react";

export default function RevealObserver() {
  useEffect(() => {
    document.documentElement.classList.add("reveal-ready");
    const updateNavigation = () => document.documentElement.classList.toggle("page-scrolled", window.scrollY > 24);
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8%" });

    updateNavigation();
    window.addEventListener("scroll", updateNavigation, { passive: true });
    elements.forEach((element) => observer.observe(element));
    return () => {
      window.removeEventListener("scroll", updateNavigation);
      observer.disconnect();
    };
  }, []);

  return null;
}