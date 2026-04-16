export type Product = {
  id: string;
  name: string;
  title: string;
  description: string;
  image: string;
  features: string[];
};

export const products: Product[] = [
  {
    id: "erp",
    name: "ERP",
    title: "Enterprise Resource Planning",
    description:
      "Unify every aspect of your organization from procurement and production to distribution and finance.",
    image: "/images/product-erp.png",
    features: [
      "Centralized data management",
      "Real-time operational dashboards",
      "Automated procurement workflows",
      "Production planning and scheduling",
      "Multi-entity support",
      "Custom reporting engine",
    ],
  },
  {
    id: "hrm",
    name: "HRM",
    title: "Human Resource Management",
    description:
      "Manage the entire employee lifecycle from recruitment to retirement with payroll and performance automation.",
    image: "/images/product-hrm.png",
    features: [
      "Applicant tracking system",
      "Automated payroll processing",
      "Performance management",
      "Time and attendance tracking",
      "Employee self-service portal",
      "Learning management system",
    ],
  },
  {
    id: "crm",
    name: "CRM",
    title: "Customer Relationship Management",
    description:
      "Build deeper customer connections with intelligent sales pipelines, campaign automation, and analytics.",
    image: "/images/product-crm.png",
    features: [
      "Visual sales pipeline",
      "Lead scoring and qualification",
      "Marketing automation",
      "Customer analytics and insights",
      "Email campaign management",
      "Service ticket management",
    ],
  },
  {
    id: "accounting",
    name: "Accounting",
    title: "Financial Management",
    description:
      "Take complete control of your finances with real-time reporting and automated reconciliation workflows.",
    image: "/images/product-accounting.png",
    features: [
      "General ledger management",
      "Accounts payable and receivable",
      "Multi-currency transactions",
      "Automated bank reconciliation",
      "Tax compliance and reporting",
      "Financial forecasting",
    ],
  },
  {
    id: "project",
    name: "Project",
    title: "Project Management",
    description:
      "Plan, track, and deliver projects with confidence using collaboration, milestones, and budget tracking.",
    image: "/images/product-project.png",
    features: [
      "Gantt chart visualization",
      "Resource allocation and planning",
      "Milestone and deadline tracking",
      "Team collaboration tools",
      "Budget and expense tracking",
      "Time logging and reports",
    ],
  },
  {
    id: "inventory",
    name: "Inventory",
    title: "Inventory Management",
    description:
      "Track stock levels across locations with real-time visibility, reorder automation, and barcode support.",
    image: "/images/product-inventory.png",
    features: [
      "Real-time stock tracking",
      "Multi-warehouse management",
      "Automated reorder points",
      "Batch and serial number tracking",
      "Barcode and QR integration",
      "Stock valuation reports",
    ],
  },
];

export const productsById = Object.fromEntries(
  products.map((product) => [product.id, product]),
) as Record<string, Product>;
