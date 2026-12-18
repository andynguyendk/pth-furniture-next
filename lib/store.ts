import { create } from "zustand";
import type { Locale } from "./i18n/request";

// ─── Wood finish options ──────────────────────────────────────────────────────
export const WOOD_FINISHES = [
  { id: "natural-teak", label: "Natural Teak", labelVi: "Gỗ Teak Tự Nhiên", hex: "#C8A882" },
  { id: "dark-walnut", label: "Dark Walnut", labelVi: "Óc Chó Tối", hex: "#4A2E1A" },
  { id: "honey-oak", label: "Honey Oak", labelVi: "Sồi Mật Ong", hex: "#D4A05A" },
  { id: "ebony", label: "Ebony Black", labelVi: "Mun Đen", hex: "#1C1008" },
  { id: "rosewood", label: "Rosewood", labelVi: "Gỗ Hồng Mộc", hex: "#6B2737" },
] as const;

export const FABRIC_OPTIONS = [
  { id: "linen-natural", label: "Natural Linen", labelVi: "Lanh Tự Nhiên", hex: "#E9E0D0" },
  { id: "velvet-moss", label: "Moss Velvet", labelVi: "Nhung Rêu", hex: "#4A7C6F" },
  { id: "cotton-ivory", label: "Ivory Cotton", labelVi: "Cotton Ngà", hex: "#F5F0E8" },
  { id: "leather-cognac", label: "Cognac Leather", labelVi: "Da Cognac", hex: "#8B4513" },
  { id: "silk-ash", label: "Ash Silk", labelVi: "Lụa Tro", hex: "#9A9A9A" },
] as const;

export type WoodFinishId = (typeof WOOD_FINISHES)[number]["id"];
export type FabricId = (typeof FABRIC_OPTIONS)[number]["id"];

// ─── Configurator State ───────────────────────────────────────────────────────
interface ConfiguratorState {
  woodFinish: WoodFinishId;
  fabric: FabricId;
  width: number;
  depth: number;
  height: number;
  setWoodFinish: (id: WoodFinishId) => void;
  setFabric: (id: FabricId) => void;
  setDimension: (axis: "width" | "depth" | "height", value: number) => void;
  reset: () => void;
}

const DEFAULT_CONFIG = {
  woodFinish: "natural-teak" as WoodFinishId,
  fabric: "linen-natural" as FabricId,
  width: 220,
  depth: 90,
  height: 75,
};

export const useConfiguratorStore = create<ConfiguratorState>((set) => ({
  ...DEFAULT_CONFIG,
  setWoodFinish: (woodFinish) => set({ woodFinish }),
  setFabric: (fabric) => set({ fabric }),
  setDimension: (axis, value) => set({ [axis]: value }),
  reset: () => set(DEFAULT_CONFIG),
}));

// ─── UI State ─────────────────────────────────────────────────────────────────
interface UIState {
  menuOpen: boolean;
  activeCollection: string;
  cursorVariant: "default" | "hover" | "drag" | "ar";
  locale: Locale;
  setMenuOpen: (open: boolean) => void;
  setActiveCollection: (id: string) => void;
  setCursorVariant: (v: UIState["cursorVariant"]) => void;
  setLocale: (l: Locale) => void;
}

export const useUIStore = create<UIState>((set) => ({
  menuOpen: false,
  activeCollection: "all",
  cursorVariant: "default",
  locale: "en",
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setActiveCollection: (activeCollection) => set({ activeCollection }),
  setCursorVariant: (cursorVariant) => set({ cursorVariant }),
  setLocale: (locale) => set({ locale }),
}));
