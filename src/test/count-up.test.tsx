import { act, cleanup, renderHook } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useCountUp } from "../hooks/use-count-up";
import { ClientResults } from "../components/ClientResults";
import { MarketingSite } from "../components/Site";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Progressive count-up figures", () => {
  it("renders the exact final PPC figures before client effects", () => {
    const document = new DOMParser().parseFromString(renderToStaticMarkup(<ClientResults />), "text/html");
    expect(Array.from(document.querySelectorAll(".ppc-metric > span"), node => node.textContent)).toEqual(["570.99%", "1.9K", "382", "692"]);
    expect(Array.from(document.querySelectorAll(".ppc-detail > b"), node => node.textContent)).toEqual(["3.3K", "£9.91", "£16.03", "£23.30"]);
  });

  it("renders final REAL NUMBERS statistics before client effects", () => {
    const document = new DOMParser().parseFromString(renderToStaticMarkup(<MarketingSite />), "text/html");
    expect(Array.from(document.querySelectorAll(".stack-stat > b"), node => node.textContent)).toEqual(["9,140+", "1,120", "298", "1,410"]);
  });

  it("keeps the final value offscreen, starts above zero on visibility, and finishes at the final value", () => {
    let tick: FrameRequestCallback | undefined;
    vi.spyOn(performance, "now").mockReturnValue(100);
    vi.stubGlobal("requestAnimationFrame", vi.fn((callback: FrameRequestCallback) => { tick = callback; return 1; }));
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    const { result, rerender } = renderHook(({ visible }) => useCountUp(9140, visible), { initialProps: { visible: false } });
    expect(result.current).toBe(9140);
    rerender({ visible: true });
    expect(result.current).toBe(4570);
    act(() => { tick?.(800); });
    expect(result.current).toBeGreaterThan(4570);
    expect(result.current).toBeLessThan(9140);
    act(() => { tick?.(1500); });
    expect(result.current).toBe(9140);
  });

  it("never starts an animation when reduced motion is requested", () => {
    const originalMatchMedia = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation(query => ({ ...originalMatchMedia(query), matches: true }));
    const requestFrame = vi.fn();
    vi.stubGlobal("requestAnimationFrame", requestFrame);
    const { result } = renderHook(() => useCountUp(570.99, true));
    expect(result.current).toBe(570.99);
    expect(requestFrame).not.toHaveBeenCalled();
  });
});