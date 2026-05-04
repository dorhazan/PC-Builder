export type Region = "il" | "worldwide";

export type Vendor = {
  id: string;
  name: string;
  region: Region;
  shipsToIL: boolean;
  searchUrl: (query: string) => string;
};

export type IsraeliRetailer = {
  id: string;
  name: string;
  contactUrl: string;
  whatsapp?: string;
  email?: string;
};

export const IL_RETAILERS: IsraeliRetailer[] = [
  {
    id: "tms",
    name: "TMS",
    contactUrl: "https://www.tms.co.il/contact-us",
    whatsapp: "972547593245",
  },
  {
    id: "ksp",
    name: "KSP",
    contactUrl: "https://ksp.co.il/web/help",
  },
  {
    id: "ivory",
    name: "Ivory",
    contactUrl: "https://www.ivory.co.il/contact.php",
  },
  {
    id: "bug",
    name: "Bug",
    contactUrl: "https://www.bug.co.il/contactus",
  },
  {
    id: "plonter",
    name: "Plonter",
    contactUrl: "https://plonter.co.il/info_b.php",
  },
];

export const VENDORS: Vendor[] = [
  // Israel-based (default for Israeli users)
  {
    id: "tms",
    name: "TMS",
    region: "il",
    shipsToIL: true,
    searchUrl: (q) => `https://www.tms.co.il/search?text=${encodeURIComponent(q)}`,
  },
  {
    id: "ksp",
    name: "KSP",
    region: "il",
    shipsToIL: true,
    searchUrl: (q) => `https://ksp.co.il/web/search/?q=${encodeURIComponent(q)}`,
  },
  {
    id: "ivory",
    name: "Ivory",
    region: "il",
    shipsToIL: true,
    searchUrl: (q) => `https://www.ivory.co.il/catalog.php?act=cat_search&search=${encodeURIComponent(q)}`,
  },
  {
    id: "bug",
    name: "Bug",
    region: "il",
    shipsToIL: true,
    searchUrl: (q) => `https://www.bug.co.il/search?searchVal=${encodeURIComponent(q)}`,
  },
  {
    id: "plonter",
    name: "Plonter",
    region: "il",
    shipsToIL: true,
    searchUrl: (q) => `https://plonter.co.il/find_in_site_b.php?keys=${encodeURIComponent(q)}`,
  },

  // International (most ship to Israel via forwarding services)
  {
    id: "amazon",
    name: "Amazon",
    region: "worldwide",
    shipsToIL: true,
    searchUrl: (q) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}`,
  },
  {
    id: "newegg",
    name: "Newegg",
    region: "worldwide",
    shipsToIL: false,
    searchUrl: (q) => `https://www.newegg.com/p/pl?d=${encodeURIComponent(q)}`,
  },
  {
    id: "pcpartpicker",
    name: "PCPartPicker",
    region: "worldwide",
    shipsToIL: false,
    searchUrl: (q) => `https://pcpartpicker.com/search/?q=${encodeURIComponent(q)}`,
  },
  {
    id: "google",
    name: "Google Shopping",
    region: "worldwide",
    shipsToIL: true,
    searchUrl: (q) => `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(q)}`,
  },
];

export function vendorsByRegion(region: Region): Vendor[] {
  return VENDORS.filter((v) => v.region === region);
}
