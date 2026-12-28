"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { getServiceById, type ServiceId, SERVICES } from "@/data/services";

const STORAGE_KEY = "worldbuilding_plan_v1";
const VALID_IDS = new Set<string>(SERVICES.map((s) => s.id));

interface PlanContextValue {
  selectedIds: ServiceId[];
  count: number;
  canUndo: boolean;
  message: string | null;
  isHydrated: boolean;
  isSelected: (id: ServiceId) => boolean;
  addService: (id: ServiceId) => void;
  removeService: (id: ServiceId) => void;
  toggleService: (id: ServiceId) => void;
  addServices: (ids: ServiceId[], label?: string) => void;
  undo: () => void;
  reset: () => void;
  dismissMessage: () => void;
}

const PlanContext = createContext<PlanContextValue | null>(null);

function sanitizeIds(raw: unknown): ServiceId[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<ServiceId>();
  const out: ServiceId[] = [];
  for (const item of raw) {
    if (typeof item === "string" && VALID_IDS.has(item)) {
      const id = item as ServiceId;
      if (!seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    }
  }
  return out;
}

export function PlanProvider({ children }: { children: React.ReactNode }) {
  const [selectedIds, setSelectedIds] = useState<ServiceId[]>([]);
  const [history, setHistory] = useState<ServiceId[][]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        setSelectedIds(sanitizeIds(parsed));
      }
    } catch {
      // sessionStorage may be unavailable in restricted contexts
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds));
    } catch {
      // ignore storage quota / privacy errors
    }
  }, [selectedIds, isHydrated]);

  const showNotice = useCallback((text: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setMessage(text);
    timerRef.current = window.setTimeout(() => {
      setMessage(null);
      timerRef.current = null;
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const pushHistory = useCallback((prev: ServiceId[]) => {
    setHistory((h) => [...h.slice(-19), prev]);
  }, []);

  const addService = useCallback(
    (id: ServiceId) => {
      setSelectedIds((prev) => {
        if (prev.includes(id)) return prev;
        pushHistory(prev);
        const name = getServiceById(id)?.shortName ?? id;
        showNotice(`Added ${name} to your plan.`);
        return [...prev, id];
      });
    },
    [pushHistory, showNotice]
  );

  const removeService = useCallback(
    (id: ServiceId) => {
      setSelectedIds((prev) => {
        if (!prev.includes(id)) return prev;
        pushHistory(prev);
        const name = getServiceById(id)?.shortName ?? id;
        showNotice(`Removed ${name} from your plan.`);
        return prev.filter((item) => item !== id);
      });
    },
    [pushHistory, showNotice]
  );

  const toggleService = useCallback(
    (id: ServiceId) => {
      setSelectedIds((prev) => {
        pushHistory(prev);
        const name = getServiceById(id)?.shortName ?? id;
        if (prev.includes(id)) {
          showNotice(`Removed ${name} from your plan.`);
          return prev.filter((item) => item !== id);
        }
        showNotice(`Added ${name} to your plan.`);
        return [...prev, id];
      });
    },
    [pushHistory, showNotice]
  );

  const addServices = useCallback(
    (ids: ServiceId[], label?: string) => {
      setSelectedIds((prev) => {
        const toAdd = ids.filter((id) => VALID_IDS.has(id) && !prev.includes(id));
        if (toAdd.length === 0) {
          showNotice("Those services are already in your plan.");
          return prev;
        }
        pushHistory(prev);
        const next = [...prev, ...toAdd];
        showNotice(
          label
            ? `Added ${toAdd.length} suggested ${toAdd.length === 1 ? "service" : "services"} (${label}).`
            : `Added ${toAdd.length} ${toAdd.length === 1 ? "service" : "services"} to your plan.`
        );
        return next;
      });
    },
    [pushHistory, showNotice]
  );

  const undo = useCallback(() => {
    setHistory((h) => {
      if (h.length === 0) return h;
      const previous = h[h.length - 1];
      setSelectedIds(previous);
      showNotice("Undid last change.");
      return h.slice(0, -1);
    });
  }, [showNotice]);

  const reset = useCallback(() => {
    setSelectedIds((prev) => {
      if (prev.length === 0) return prev;
      pushHistory(prev);
      showNotice("Cleared your plan. Use Undo to restore.");
      return [];
    });
  }, [pushHistory, showNotice]);

  const isSelected = useCallback((id: ServiceId) => selectedIds.includes(id), [selectedIds]);
  const dismissMessage = useCallback(() => setMessage(null), []);

  const value = useMemo<PlanContextValue>(
    () => ({
      selectedIds,
      count: selectedIds.length,
      canUndo: history.length > 0,
      message,
      isHydrated,
      isSelected,
      addService,
      removeService,
      toggleService,
      addServices,
      undo,
      reset,
      dismissMessage,
    }),
    [
      selectedIds,
      history.length,
      message,
      isHydrated,
      isSelected,
      addService,
      removeService,
      toggleService,
      addServices,
      undo,
      reset,
      dismissMessage,
    ]
  );

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error("usePlan must be used within a PlanProvider");
  return ctx;
}
