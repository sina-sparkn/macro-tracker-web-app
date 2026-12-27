import React from "react";

interface AndroidFrameProps {
  children: React.ReactNode;
  dir?: "rtl" | "ltr";
}

export default function AndroidFrame({ children, dir = "ltr" }: AndroidFrameProps) {
  return (
    <div
      dir={dir}
      lang={dir === "rtl" ? "fa" : "en"}
      className="min-h-screen w-full ns-studio-canvas text-[var(--ns-ink)] flex flex-col transition-colors"
    >
      {children}
    </div>
  );
}
