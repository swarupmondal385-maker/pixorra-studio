import { Component, Suspense, lazy, type ReactNode } from "react";
import type { Application } from "@splinetool/runtime";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface SplineSceneProps {
  scene: string;
  className?: string;
  onLoad?: (app: Application) => void;
  /** Called when the 3D scene can't run (no WebGL, too many 3D canvases, lost GPU). */
  onError?: () => void;
}

/** Keeps a failed 3D scene from taking the whole page down with it. Spline re-throws its
 *  load errors (for example "Error creating WebGL context") during render, and without a
 *  boundary here React hands that to the router, which shows the full-page error screen. */
class SplineBoundary extends Component<
  { children: ReactNode; onError?: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn("[spline] 3D scene could not load", error);
    this.props.onError?.();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** True when the browser can make a WebGL canvas right now. */
export function canUseWebGL() {
  if (typeof document === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return false;
    (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/** Spline 3D scene, code-split so the heavy runtime only loads when it is rendered. */
export function SplineScene({ scene, className, onLoad, onError }: SplineSceneProps) {
  return (
    <SplineBoundary onError={onError}>
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center">
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-ink/15 border-t-ink/60" />
          </div>
        }
      >
        <Spline scene={scene} className={className} onLoad={onLoad} />
      </Suspense>
    </SplineBoundary>
  );
}
