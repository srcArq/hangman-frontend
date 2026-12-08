import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import Turnstile, { TURNSTILE_SITE_KEY } from "../components/Turnstile";

describe("Turnstile", () => {
    it("no carga nada si no hay clave pública configurada", () => {
        expect(TURNSTILE_SITE_KEY).toBe("");
        const onToken = vi.fn();
        const { container } = render(<Turnstile onToken={onToken} />);
        expect(container.innerHTML).toBe("");
        expect(document.querySelector('script[src*="challenges.cloudflare.com"]')).toBeNull();
        expect(onToken).not.toHaveBeenCalled();
    });
});
