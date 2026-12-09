import { createContext, useContext, useState } from 'react';

const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1, step: 5 },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, step: 5 },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79, step: 5 },
  NPR: { code: 'NPR', symbol: 'NPR ', rate: 134.5, step: 500 },
};

const CurrencyContext = createContext({
  currency: 'USD',
  setCurrency: () => {},
  formatPrice: (amount) => `$${amount}`,
  currencies: Object.keys(CURRENCIES),
});

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState('USD');

  const formatPrice = (usdAmount) => {
    const cfg = CURRENCIES[currency] || CURRENCIES.USD;
    const raw = usdAmount * cfg.rate;
    const rounded = Math.round(raw / cfg.step) * cfg.step;
    return `${cfg.symbol}${rounded.toLocaleString('en-US')}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        currencies: Object.keys(CURRENCIES),
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
