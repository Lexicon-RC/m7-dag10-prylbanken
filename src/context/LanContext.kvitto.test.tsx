import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import type { ReactNode } from "react";
import { LanProvider, useLan } from "./LanContext.tsx";
import { prylar } from "../data/prylar.ts";

const wrapper = ({ children }: { children: ReactNode }) => <LanProvider>{children}</LanProvider>;

describe("LanContext: kvitto", () => {
  it("har inget kvitto från början", () => {
    const { result } = renderHook(() => useLan(), { wrapper });
    expect(result.current.kvitto).toBeNull();
  });
  it("skickaForfragan gör kvitto av listan och tömmer den", () => {
    const { result } = renderHook(() => useLan(), { wrapper });
    act(() => result.current.dispatch({ typ: "laggTill", pryl: prylar[0] }));
    act(() => result.current.dispatch({ typ: "andraDagar", id: prylar[0].id, dagar: 2 }));
    act(() => result.current.skickaForfragan());
    expect(result.current.kvitto).toEqual({ rader: [{ pryl: prylar[0], dagar: 2 }], summa: 80 });
    expect(result.current.lan).toEqual([]);
  });
  it("gör inget kvitto av en tom lista", () => {
    const { result } = renderHook(() => useLan(), { wrapper });
    act(() => result.current.skickaForfragan());
    expect(result.current.kvitto).toBeNull();
  });
});
