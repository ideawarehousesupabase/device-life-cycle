export type DeviceStatus = "Active" | "Under Repair" | "Ready For Resale" | "Retired";
export type DeviceType = "Smartphone" | "Laptop";

export type Repair = { id: string; date: string; type: string; technician: string; notes: string };
export type Component = { name: string; category: "OEM" | "Certified Compatible" | "Third Party" };
export type TimelineEvent = { id: string; date: string; title: string; description: string };
export type Diagnostic = { label: string; value: number | string; type: "percent" | "pass" | "score" };

export type Device = {
  id: string;
  name: string;
  brand: string;
  model: string;
  type: DeviceType;
  serial: string;
  owner: string;
  status: DeviceStatus;
  trustScore: number;
  resaleReadiness: number;
  diagnostics: Diagnostic[];
  repairs: Repair[];
  components: Component[];
  timeline: TimelineEvent[];
  trustBreakdown: { label: string; value: number; max: number }[];
};

const defaultDiagnostics: Diagnostic[] = [
  { label: "Battery Health", value: 92, type: "percent" },
  { label: "Display Test", value: "Pass", type: "pass" },
  { label: "Camera Test", value: "Pass", type: "pass" },
  { label: "Speaker Test", value: "Pass", type: "pass" },
  { label: "Performance Score", value: 88, type: "score" },
];

const defaultBreakdown = [
  { label: "Diagnostic Health", value: 25, max: 30 },
  { label: "Repair Verification", value: 20, max: 25 },
  { label: "Component Quality", value: 20, max: 25 },
  { label: "Quality Check", value: 23, max: 25 },
];

const defaultTimeline: TimelineEvent[] = [
  { id: "1", date: "2025-01-15", title: "Device Registered", description: "Initial intake & onboarding" },
  { id: "2", date: "2025-02-02", title: "Diagnostic Completed", description: "Full system diagnostic passed" },
  { id: "3", date: "2025-03-18", title: "Battery Replaced", description: "OEM battery installed" },
  { id: "4", date: "2025-04-05", title: "Quality Check Passed", description: "Certified by senior technician" },
  { id: "5", date: "2025-04-10", title: "Passport Generated", description: "Digital trust passport issued" },
];

const defaultComponents: Component[] = [
  { name: "Battery", category: "OEM" },
  { name: "Display", category: "Certified Compatible" },
  { name: "Camera", category: "Third Party" },
  { name: "Logic Board", category: "OEM" },
  { name: "Speaker", category: "Certified Compatible" },
];

const defaultRepairs: Repair[] = [
  { id: "r1", date: "2025-03-18", type: "Battery Replacement", technician: "A. Patel", notes: "OEM battery, calibrated." },
  { id: "r2", date: "2025-02-20", type: "Display Repair", technician: "M. Chen", notes: "Cracked glass replaced." },
];

export const mockDevices: Device[] = [
  {
    id: "dev-001",
    name: "iPhone 14 Pro - Unit A",
    brand: "Apple",
    model: "iPhone 14 Pro",
    type: "Smartphone",
    serial: "356789102345671",
    owner: "Sarah Johnson",
    status: "Ready For Resale",
    trustScore: 92,
    resaleReadiness: 94,
    diagnostics: defaultDiagnostics,
    repairs: defaultRepairs,
    components: defaultComponents,
    timeline: defaultTimeline,
    trustBreakdown: defaultBreakdown,
  },
  {
    id: "dev-002",
    name: "Galaxy S23 Ultra",
    brand: "Samsung",
    model: "SM-S918B",
    type: "Smartphone",
    serial: "352099001761481",
    owner: "Marcus Lee",
    status: "Under Repair",
    trustScore: 71,
    resaleReadiness: 68,
    diagnostics: [
      { label: "Battery Health", value: 78, type: "percent" },
      { label: "Display Test", value: "Pass", type: "pass" },
      { label: "Camera Test", value: "Pass", type: "pass" },
      { label: "Speaker Test", value: "Pass", type: "pass" },
      { label: "Performance Score", value: 74, type: "score" },
    ],
    repairs: [{ id: "r1", date: "2025-05-02", type: "Charging Port", technician: "L. Rivera", notes: "Port replaced." }],
    components: defaultComponents,
    timeline: defaultTimeline.slice(0, 3),
    trustBreakdown: [
      { label: "Diagnostic Health", value: 20, max: 30 },
      { label: "Repair Verification", value: 18, max: 25 },
      { label: "Component Quality", value: 17, max: 25 },
      { label: "Quality Check", value: 16, max: 25 },
    ],
  },
  {
    id: "dev-003",
    name: "MacBook Pro 14",
    brand: "Apple",
    model: "M2 Pro",
    type: "Laptop",
    serial: "C02XL1ABCDEF",
    owner: "TechCorp Inc.",
    status: "Active",
    trustScore: 96,
    resaleReadiness: 90,
    diagnostics: defaultDiagnostics,
    repairs: [],
    components: defaultComponents,
    timeline: defaultTimeline.slice(0, 2),
    trustBreakdown: defaultBreakdown,
  },
  {
    id: "dev-004",
    name: "Pixel 8",
    brand: "Google",
    model: "GA04832",
    type: "Smartphone",
    serial: "990000862471854",
    owner: "Emily Davis",
    status: "Ready For Resale",
    trustScore: 88,
    resaleReadiness: 89,
    diagnostics: defaultDiagnostics,
    repairs: defaultRepairs.slice(0, 1),
    components: defaultComponents,
    timeline: defaultTimeline,
    trustBreakdown: defaultBreakdown,
  },
  {
    id: "dev-005",
    name: "Dell XPS 15",
    brand: "Dell",
    model: "XPS 9530",
    type: "Laptop",
    serial: "DXPS9530-7745",
    owner: "Northwind Ltd.",
    status: "Under Repair",
    trustScore: 65,
    resaleReadiness: 60,
    diagnostics: [
      { label: "Battery Health", value: 65, type: "percent" },
      { label: "Display Test", value: "Pass", type: "pass" },
      { label: "Camera Test", value: "Pass", type: "pass" },
      { label: "Speaker Test", value: "Pass", type: "pass" },
      { label: "Performance Score", value: 70, type: "score" },
    ],
    repairs: defaultRepairs,
    components: defaultComponents,
    timeline: defaultTimeline.slice(0, 3),
    trustBreakdown: [
      { label: "Diagnostic Health", value: 18, max: 30 },
      { label: "Repair Verification", value: 16, max: 25 },
      { label: "Component Quality", value: 15, max: 25 },
      { label: "Quality Check", value: 16, max: 25 },
    ],
  },
];
