
import InvoicePreview from "./components/InvoicePreview";
import { sampleInvoice } from "./data/sampleInvoice";
import "./App.css";

function App() {
  return (
    <InvoicePreview
      initialData={sampleInvoice}
      loading={false}
    />
  );
}

export default App;
