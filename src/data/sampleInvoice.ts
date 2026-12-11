
export interface InvoiceItem {
  id: number;
  description: string;
  quantity: number;
  price: number;
}

export interface InvoiceData {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  seller: {
    name: string;
    email: string;
    address: string;
  };
  customer: {
    name: string;
    email: string;
    address: string;
  };
  items: InvoiceItem[];
  taxRate: number;
  currency: string;
}

export const sampleInvoice: InvoiceData = {
  invoiceNumber: "INV-2026-001",
  issueDate: "2026-12-11",
  dueDate: "2026-12-25",

  seller: {
    name: "NOVA DIGITAL STUDIO",
    email: "hello@novadigital.com",
    address: "Chennai, Tamil Nadu, India",
  },

  customer: {
    name: "Alex Morgan",
    email: "alex@example.com",
    address: "Bengaluru, Karnataka, India",
  },

  items: [
    {
      id: 1,
      description: "Website UI Design",
      quantity: 1,
      price: 12000,
    },
    {
      id: 2,
      description: "Frontend Development",
      quantity: 2,
      price: 8000,
    },
    {
      id: 3,
      description: "Responsive Testing",
      quantity: 1,
      price: 3000,
    },
  ],

  taxRate: 18,
  currency: "INR",
};
