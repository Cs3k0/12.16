import { useCurrency } from "../CurrencyContext";

const Header: React.FC = () => {
  const { currentCurrency, supportedCurrencies, changeCurrency } = useCurrency();

  return (
    <header className="flashing-header">
      <h1 className="flashing-header-title">Webshop</h1>
      <div>
        <label htmlFor="currency-select" className="flashing-header-label">Pénznem:</label>
        <select
          id="currency-select"
          value={currentCurrency}
          onChange={e => changeCurrency(e.target.value)}
          className="flashing-header-select"
        >
          {supportedCurrencies.map((cur: string) => (
            <option key={cur} value={cur}>{cur}</option>
          ))}
        </select>
      </div>
    </header>
  );
};

export default Header;
