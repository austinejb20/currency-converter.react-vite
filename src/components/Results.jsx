export default function Result({ result }) {
  if (!result) return null;
  return <div id="result">{result}</div>;
}
