import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meenakshi K A | Robotics & AI Engineer",
  description: "Portfolio of Meenakshi K A, a Robotics and AI Engineer working across ROS2, autonomous robotics, embedded systems, and intelligent automation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}