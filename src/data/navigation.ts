export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  indexLabel: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: "home", label: "Home", href: "#home", indexLabel: "01" },
  { id: "ampere-products", label: "Models", href: "#ampere-products", indexLabel: "02" },
  { id: "ampere-engineering", label: "Engineering", href: "#ampere-engineering", indexLabel: "03" },
  { id: "ampere-technology", label: "Technology", href: "#ampere-technology", indexLabel: "04" },
  { id: "components", label: "Components", href: "#components", indexLabel: "05" },
  { id: "ampere-trust", label: "Heritage", href: "#ampere-trust", indexLabel: "06" },
  { id: "enquiry", label: "Enquire", href: "#enquiry", indexLabel: "07" },
];
