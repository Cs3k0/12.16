import Header from "./components/Header";
import ProductList from "./components/ProductList";
import { CurrencyProvider } from "./CurrencyContext";

function App() {
  return (
    <CurrencyProvider>
      <div className="flashing-bg">
        <Header />
        <ProductList />
      </div>
    </CurrencyProvider>
  );
}

export default App;
