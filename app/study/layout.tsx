import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./study.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "AKTU Study Hub — 7-Mark Exam Preparation",
    template: "%s | AKTU Study Hub",
  },
  description:
    "Exam-oriented AKTU B.Tech study workspace with syllabus analysis, verified PYQs, structured 7-mark English answers, easy Hinglish explanations, and high-resolution diagrams.",
};

export default function StudyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${plusJakarta.variable} ${jetbrainsMono.variable} st-app-root`}>
      {children}
    </div>
  );
}
