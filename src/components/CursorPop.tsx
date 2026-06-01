import { useEffect } from "react";

export function CursorPop() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const dot = document.createElement("div");
    dot.className = "cursor-pop-dot";
    document.body.appendChild(dot);
    let raf = 0, x = 0, y = 0, tx = 0, ty = 0;
    const onMove = (e: MouseEvent) => {
      tx = e.clientX; ty = e.clientY;
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a,button,[role=button],.lift,article,input,textarea,label");
      dot.classList.toggle("is-hover", !!interactive);
    };
    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) ${dot.classList.contains("is-hover") ? "scale(2.2)" : "scale(1)"}`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      dot.remove();
    };
  }, []);
  return null;
}
