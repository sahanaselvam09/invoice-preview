
import { useMemo, useState } from "react";
import type { InvoiceData, InvoiceItem } from "../data/sampleInvoice";
import "./InvoicePreview.css";

interface InvoicePreviewProps {
  initialData: InvoiceData;
  loading?: boolean;
}

function InvoicePreview({
  initialData,
  loading = false,
}: InvoicePreviewProps) {
  const [invoice, setInvoice] = useState<InvoiceData>(initialData);
  const [error, setError] = useState("");

  const subtotal = useMemo(
    () =>
      invoice.items.reduce(
        (total, item) => total + item.quantity * item.price,
        0
      ),
    [invoice.items]
  );

  const taxAmount = subtotal * (invoice.taxRate / 100);
  const grandTotal = subtotal + taxAmount;

  const formatMoney = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: invoice.currency,
      maximumFractionDigits: 2,
    }).format(amount);

  const updateField = (
    section: "seller" | "customer",
    field: "name" | "email" | "address",
    value: string
  ) => {
    setInvoice((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        [field]: value,
      },
    }));
  };

  const updateItem = (
    id: number,
    field: keyof InvoiceItem,
    value: string
  ) => {
    setInvoice((previous) => ({
      ...previous,
      items: previous.items.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]:
                field === "description" ? value : Number(value),
            }
          : item
      ),
    }));
  };

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now(),
      description: "",
      quantity: 1,
      price: 0,
    };

    setInvoice((previous) => ({
      ...previous,
      items: [...previous.items, newItem],
    }));
  };

  const removeItem = (id: number) => {
    setInvoice((previous) => ({
      ...previous,
      items: previous.items.filter((item) => item.id !== id),
    }));
  };

  const handlePrint = () => {
    if (!invoice.seller.name.trim() || !invoice.customer.name.trim()) {
      setError("Please enter the seller and customer names.");
      return;
    }

    if (
      invoice.taxRate < 0 ||
      invoice.taxRate > 100 ||
      !Number.isFinite(invoice.taxRate)
    ) {
      setError("Please enter a tax rate between 0 and 100.");
      return;
    }

    if (
      invoice.items.length === 0 ||
      invoice.items.some(
        (item) =>
          !item.description.trim() ||
          item.quantity <= 0 ||
          item.price < 0
      )
    ) {
      setError("Please check your invoice items before printing.");
      return;
    }

    setError("");
    window.print();
  };

  if (loading) {
    return <div className="state-message">Loading invoice...</div>;
  }

  return (
    <div className="invoice-page">
      <header className="topbar no-print">
        <div>
          <span className="brand-mark">N</span>
          <span className="brand-name">NOVA INVOICE</span>
        </div>
        <span className="preview-label">INVOICE PREVIEW</span>
      </header>

      <main className="workspace">
        <div className="page-heading no-print">
          <div>
            <span className="eyebrow">DOCUMENT WORKSPACE</span>
            <h1>Invoice Preview</h1>
            <p>Edit your invoice details and preview the final document.</p>
          </div>

          <button className="print-button" onClick={handlePrint}>
            Print / Save PDF
          </button>
        </div>

        {error && <div className="error-message no-print">{error}</div>}

        <section className="invoice-sheet">
          <div className="invoice-header">
            <div>
              <span className="eyebrow">PAYMENT DOCUMENT</span>
              <h2>INVOICE</h2>
              <p>Thank you for your business.</p>
            </div>

            <div className="invoice-number">
              <p>{invoice.invoiceNumber}</p>
              <span>INVOICE NUMBER</span>
            </div>
          </div>

          <div className="details-grid">
            <div className="detail-block">
              <span className="eyebrow">FROM / SELLER</span>

              <input
                aria-label="Seller name"
                value={invoice.seller.name}
                onChange={(e) =>
                  updateField("seller", "name", e.target.value)
                }
              />

              <input
                aria-label="Seller email"
                value={invoice.seller.email}
                onChange={(e) =>
                  updateField("seller", "email", e.target.value)
                }
              />

              <input
                aria-label="Seller address"
                value={invoice.seller.address}
                onChange={(e) =>
                  updateField("seller", "address", e.target.value)
                }
              />
            </div>

            <div className="detail-block">
              <span className="eyebrow">BILL TO / CUSTOMER</span>

              <input
                aria-label="Customer name"
                value={invoice.customer.name}
                onChange={(e) =>
                  updateField("customer", "name", e.target.value)
                }
              />

              <input
                aria-label="Customer email"
                value={invoice.customer.email}
                onChange={(e) =>
                  updateField("customer", "email", e.target.value)
                }
              />

              <input
                aria-label="Customer address"
                value={invoice.customer.address}
                onChange={(e) =>
                  updateField("customer", "address", e.target.value)
                }
              />
            </div>
          </div>

          <div className="date-grid">
            <label>
              <span className="eyebrow">ISSUE DATE</span>
              <input
                type="date"
                value={invoice.issueDate}
                onChange={(e) =>
                  setInvoice({ ...invoice, issueDate: e.target.value })
                }
              />
            </label>

            <label>
              <span className="eyebrow">DUE DATE</span>
              <input
                type="date"
                value={invoice.dueDate}
                onChange={(e) =>
                  setInvoice({ ...invoice, dueDate: e.target.value })
                }
              />
            </label>
          </div>

          <section className="items-section">
            <div className="section-title">
              <h3>Invoice Items</h3>
              <span>DESCRIPTION AND PRICING</span>
            </div>

            <div className="table-scroll">
              
<table className="items-table">
  <thead>
    <tr>
      <th>Description</th>
      <th>Quantity</th>
      <th>Unit Price</th>
      <th>Amount</th>
      <th className="no-print">Action</th>
    </tr>
  </thead>

  <tbody>
    {invoice.items.map((item) => (
      <tr key={item.id}>
        <td data-label="Description">
          <input
            aria-label="Item description"
            value={item.description}
            onChange={(e) =>
              updateItem(item.id, "description", e.target.value)
            }
          />
        </td>

        <td data-label="Quantity">
          <input
            aria-label="Item quantity"
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) =>
              updateItem(item.id, "quantity", e.target.value)
            }
          />
        </td>

        <td data-label="Unit Price">
          <input
            aria-label="Unit price"
            type="number"
            min="0"
            value={item.price}
            onChange={(e) =>
              updateItem(item.id, "price", e.target.value)
            }
          />
        </td>

        <td className="amount" data-label="Amount">
          {formatMoney(item.quantity * item.price)}
        </td>

        <td className="no-print" data-label="Action">
          <button
            className="remove-button"
            onClick={() => removeItem(item.id)}
          >
            Remove
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

            </div>

            {invoice.items.length === 0 && (
              <div className="empty-state">
                No invoice items added yet.
              </div>
            )}

            <button className="add-button no-print" onClick={addItem}>
              + Add Item
            </button>
          </section>

          <div className="bottom-grid">
            <div className="notes">
              <span className="eyebrow">PAYMENT NOTES</span>
              <p>
                Please make the payment before the due date.
                Thank you for choosing our services.
              </p>
            </div>

            <div className="totals">
              <div>
                <span>Subtotal</span>
                <strong>{formatMoney(subtotal)}</strong>
              </div>

              <div className="tax-row">
                <label htmlFor="tax-rate">Tax (%)</label>
                <input
                  id="tax-rate"
                  type="number"
                  min="0"
                  max="100"
                  value={invoice.taxRate}
                  onChange={(e) =>
                    setInvoice({
                      ...invoice,
                      taxRate:
                        e.target.value === "" ? 0 : Number(e.target.value),
                    })
                  }
                />
                <strong>{formatMoney(taxAmount)}</strong>
              </div>

              <div className="grand-total">
                <span>Total Amount</span>
                <strong>{formatMoney(grandTotal)}</strong>
              </div>
            </div>
          </div>

          <footer className="invoice-footer">
            <p>NOVA DIGITAL STUDIO</p>
            <span>GENERATED WITH NOVA INVOICE PREVIEW</span>
          </footer>
        </section>

        <p className="bottom-caption no-print">
          SIMPLE · CLEAR · PROFESSIONAL
        </p>
      </main>
    </div>
  );
}

export default InvoicePreview;
