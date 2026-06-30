import { useState, useEffect } from "react";

export default function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("EUR");
  const [toCurrency, setToCurrency] = useState("USD");
  const [converted, setConverted] = useState(null);
  const [error,setError] = useState(null);

  useEffect(() => {
    async function getCurrency() {
      try {
        if(fromCurrency === toCurrency) {
          setConverted(amount);
          return;
        }

        const res = await fetch(
          `https://api.frankfurter.dev/v2/rate/${fromCurrency}/${toCurrency}`
        );

        if(!res.ok) {
          throw new Error(`Error: ${res.status}, ${res.status.text}`);
        }

        const data = await res.json(); // { rate: number, ... }

        console.log(data);

        const sum = Number(amount);
        const rate = Number(data.rate);
        setConverted(Number.isFinite(sum) && Number.isFinite(rate) ? sum * rate : null);
        setError(null);
      } catch (err) {
        setError(err.message);
        setConverted(null);
      }
    }

    getCurrency();
  }, [amount, fromCurrency, toCurrency]);

  function renderError(){
    return <p>{error}</p>;
  };

  function renderOutput(){
    return <p>OUTPUT: {converted ?? ''}</p>;
  };

  return (
    <div>
      <input
        type="text"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter amount"
      />

      <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="UYU">UYU</option>
      </select>

      <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="UYU">UYU</option>
      </select>

      {/* <p>OUTPUT: {converted ?? ""}</p> */}
      {error ? renderError() : renderOutput()}
    </div>
  );
}

