import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

type TimeZoneOption = "local" | "asia-dubai";

interface SettingsState {
  timeZone: TimeZoneOption;
}

interface SettingsContextValue extends SettingsState {
  updateTimeZone: (timeZone: TimeZoneOption) => void;
}

const defaultSettings: SettingsState = {
  timeZone: "asia-dubai",
};

const SettingsContext = createContext<SettingsContextValue>({
  ...defaultSettings,
  updateTimeZone: () => undefined,
});

const STORAGE_KEY = "aiems-settings";

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<SettingsState>(() => {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
    if (raw) {
      try {
        return { ...defaultSettings, ...JSON.parse(raw) };
      } catch (error) {
        console.error("Failed to parse settings, resetting to defaults.", error);
      }
    }
    return defaultSettings;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    }
  }, [settings]);

  const value = useMemo(
    () => ({
      ...settings,
      updateTimeZone: (timeZone: TimeZoneOption) => setSettings((prev) => ({ ...prev, timeZone })),
    }),
    [settings],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export const useSettings = () => useContext(SettingsContext);

