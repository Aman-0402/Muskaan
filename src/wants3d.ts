// Who gets 3D. Must not import Three.js, so phones can check without downloading it.

/** True when the browser can draw 3D on a real graphics chip. */
export function can3D() {
  try {
    const gl = (document.createElement("canvas").getContext("webgl2") || document.createElement("canvas").getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

/** True on wide screens with a mouse, where 3D starts by itself. */
export const wants3D = () => matchMedia("(pointer: fine)").matches && innerWidth >= 900 && can3D();
