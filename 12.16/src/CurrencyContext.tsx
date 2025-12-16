import { createContext, useContext, useState, type ReactNode } from "react";

const RATES: Record<string, number> = {
  HUF: 1,
  USD: 0.0028, 
  EUR: 0.0025, 
};

interface CurrencyContextType {
  currentCurrency: string;
  supportedCurrencies: string[];
  changeCurrency: (newCurrency: string) => void;
  format: (valueHuf: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const useCurrency = () => {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("CurrencyContext not found");
  return ctx;
};

const supportedCurrencies = ["HUF", "USD", "EUR"];

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currentCurrency, setCurrentCurrency] = useState<string>("HUF");

  const changeCurrency = (newCurrency: string) => {
    if (!supportedCurrencies.includes(newCurrency)) {
      throw new Error("Nem támogatott pénznem: " + newCurrency);
    }
    setCurrentCurrency(newCurrency);
  };

  const format = (valueHuf: number) => {
    if (currentCurrency === "HUF") return `${valueHuf} Ft`;
    const rate = RATES[currentCurrency];
    const symbol = currentCurrency === "USD" ? "$" : "€";
    const value = (valueHuf * rate).toFixed(2);
    return `${symbol}${value}`;
  };

  return (
    <CurrencyContext.Provider value={{ currentCurrency, supportedCurrencies, changeCurrency, format }}>
      {children}
    </CurrencyContext.Provider>
  );
};
