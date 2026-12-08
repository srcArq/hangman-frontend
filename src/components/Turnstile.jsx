import { useEffect, useRef } from "react";

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** Clave pública del widget. Sin ella no se carga nada y el ranking funciona igual. */
export const TURNSTILE_SITE_KEY = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? "";

function loadScript() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    return new Promise((resolve, reject) => {
        let script = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
        if (!script) {
            script = document.createElement("script");
            script.src = SCRIPT_SRC;
            script.async = true;
            document.head.appendChild(script);
        }
        script.addEventListener("load", () => resolve(window.turnstile));
        script.addEventListener("error", reject);
    });
}

/** Widget de Cloudflare Turnstile que entrega su token por onToken. */
const Turnstile = ({ onToken, onError }) => {
    const container = useRef(null);

    useEffect(() => {
        if (!TURNSTILE_SITE_KEY) return undefined;
        let widgetId;
        let cancelled = false;
        loadScript()
            .then((turnstile) => {
                if (cancelled || !container.current) return;
                widgetId = turnstile.render(container.current, {
                    sitekey: TURNSTILE_SITE_KEY,
                    callback: onToken,
                    "error-callback": onError,
                });
            })
            .catch(() => onError?.());
        return () => {
            cancelled = true;
            if (widgetId !== undefined) window.turnstile?.remove(widgetId);
        };
    }, []);

    if (!TURNSTILE_SITE_KEY) return null;
    return <div ref={container} className="turnstile" />;
};

export default Turnstile;
