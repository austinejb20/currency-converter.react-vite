import CurrencySelect from "./CurrencySelect";

export default function ConverterForm({
  currencies,
  amount,
  setAmount,
  fromCurrency,
  setFromCurrency,
  toCurrency,
  setToCurrency,
  onSubmit,
}) {
  return (
    <> 
        <form id="converter-form" onSubmit={onSubmit}>
        <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
            type="number"
            id="amount"
            placeholder="Enter amount"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            />
        </div>

        <CurrencySelect
            id="from-currency"
            label="From"
            currencies={currencies}
            value={fromCurrency}
            onChange={setFromCurrency}
        />

        <CurrencySelect
            id="to-currency"
            label="To"
            currencies={currencies}
            value={toCurrency}
            onChange={setToCurrency}
        />

        <button type="submit">Convert</button>
        </form>
    </>
  );
}
