"use client";

import { Suspense, type ComponentProps, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { cn } from "@/lib/cn";

interface CanvasWrapperProps {
  children: ReactNode;
  className?: string;
  fallback?: ReactNode;
  canvasProps?: Omit<ComponentProps<typeof Canvas>, "children">;
}

/**
 * Reusable React Three Fiber canvas boundary for optional, section-specific 3D scenes.
 */
export function CanvasWrapper({
  children,
  className,
  fallback = null,
  canvasProps,
}: CanvasWrapperProps) {
  return (
    <div className={cn("relative h-full w-full", className)}>
      <Suspense fallback={fallback}>
        <Canvas dpr={[1, 2]} {...canvasProps}>
          {children}
        </Canvas>
      </Suspense>
    </div>
  );
}

