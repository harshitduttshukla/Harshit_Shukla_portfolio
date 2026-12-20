"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { BorderBeam as VendorBorderBeam } from "border-beam";

export function BorderBeam({ children, ...props }: ComponentProps<typeof VendorBorderBeam>) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!mounted) {
    return (
      <div
        className={props.className}
        style={{
          position: "relative",
          borderRadius: props.borderRadius ?? 999,
          overflow: "hidden",
          ...props.style,
        }}
      >
        {children}
      </div>
    );
  }

  return <VendorBorderBeam {...props}>{children}</VendorBorderBeam>;
}
