import { useState, useEffect } from "react";
import Header from "./components/Header";
import ConverterForm from "./components/ConverterForm";
import Result from "./components/Results";
import "./App.css";

export default function App() {
  const [currencies, setCurrencies] = useState([]);
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [result, setResult] = useState("");

  useEffect(() => {
    fetchCurrencies();
  }, []);

  async function fetchCurrencies() {
    const response = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
    const data = await response.json();
    const currencyOptions = Object.keys(data.rates);
    setCurrencies(currencyOptions);
  }

  async function convertCurrency(e) {
    e.preventDefault();

    const amountValue = parseFloat(amount);

    if (amountValue < 0) {
      alert("Please enter a valid amount");
      return;
    }

    const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
    const data = await response.json();

    const rate = data.rates[toCurrency];
    const convertedAmount = (amountValue * rate).toFixed(2);

    setResult(`${amountValue} ${fromCurrency} = ${convertedAmount} ${toCurrency}`);
  }

  return (
    <> 
      <div className="container">
        <Header />
        <ConverterForm
          currencies={currencies}
          amount={amount}
          setAmount={setAmount}
          fromCurrency={fromCurrency}
          setFromCurrency={setFromCurrency}
          toCurrency={toCurrency}
          setToCurrency={setToCurrency}
          onSubmit={convertCurrency}
        />
        <Result result={result} />
      </div>
    </>
  );
}
