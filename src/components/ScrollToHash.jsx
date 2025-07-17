import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToHash = () => {
    const { hash } = useLocation();

    useEffect(() => {
        if (hash) {
        setTimeout(() => {
            const el = document.querySelector(hash);
            if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }, 100);
        }
    }, [hash]);

    return null;
};

export default ScrollToHash;
