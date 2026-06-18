import { useRef, useEffect, useState } from "react";

/**
 * useTilt — hiệu ứng nghiêng 3D theo con trỏ chuột (parallax depth).
 * Trả về ref gắn vào phần tử .tilt. Tự tắt trên thiết bị cảm ứng.
 */
export function useTilt(max = 12) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia("(hover: none)").matches) return; // bỏ qua mobile

        let raf = null;
        const onMove = (e) => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                el.style.transform =
                    `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-6px)`;
            });
        };
        const reset = () => {
            cancelAnimationFrame(raf);
            el.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
        };
        el.addEventListener("mousemove", onMove);
        el.addEventListener("mouseleave", reset);
        return () => {
            el.removeEventListener("mousemove", onMove);
            el.removeEventListener("mouseleave", reset);
            cancelAnimationFrame(raf);
        };
    }, [max]);

    return ref;
}

/**
 * useReveal — thêm class "in" khi phần tử cuộn vào màn hình (scroll animation).
 */
export function useReveal() {
    const ref = useRef(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || shown) return;
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((en) => {
                    if (en.isIntersecting) { setShown(true); io.disconnect(); }
                });
            },
            { threshold: 0.12 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, [shown]);

    return [ref, shown];
}
