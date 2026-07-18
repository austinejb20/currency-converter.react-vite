export default function CurrencySelect({ id, label, currencies, value, onChange }) {
  return (
        <> 
        <div className="form-group">
        <label htmlFor={id}>{label}</label>
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
            {currencies.map((currency) => (
            <option key={currency} value={currency}>
                {currency}
            </option>
            ))}
        </select>
        </div>
    </>
  );
}
