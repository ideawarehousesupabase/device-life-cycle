import { useSyncExternalStore } from "react";
import { mockDevices, type Device, type Repair } from "./mock-devices";

let devices: Device[] = [...mockDevices];
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

export const deviceStore = {
  getAll: () => devices,
  getById: (id: string) => devices.find((d) => d.id === id),
  add: (d: Omit<Device, "id" | "trustScore" | "resaleReadiness" | "diagnostics" | "repairs" | "components" | "timeline" | "trustBreakdown" | "status">) => {
    const newDevice: Device = {
      ...d,
      id: `dev-${Math.random().toString(36).slice(2, 8)}`,
      status: "Active",
      trustScore: 85,
      resaleReadiness: 80,
      diagnostics: [
        { label: "Battery Health", value: 95, type: "percent" },
        { label: "Display Test", value: "Pass", type: "pass" },
        { label: "Camera Test", value: "Pass", type: "pass" },
        { label: "Speaker Test", value: "Pass", type: "pass" },
        { label: "Performance Score", value: 90, type: "score" },
      ],
      repairs: [],
      components: [
        { name: "Battery", category: "OEM" },
        { name: "Display", category: "OEM" },
      ],
      timeline: [
        { id: "1", date: new Date().toISOString().slice(0, 10), title: "Device Registered", description: "Initial intake" },
      ],
      trustBreakdown: [
        { label: "Diagnostic Health", value: 26, max: 30 },
        { label: "Repair Verification", value: 22, max: 25 },
        { label: "Component Quality", value: 22, max: 25 },
        { label: "Quality Check", value: 15, max: 25 },
      ],
    };
    devices = [newDevice, ...devices];
    emit();
    return newDevice;
  },
  addRepair: (deviceId: string, repair: Omit<Repair, "id" | "date">) => {
    devices = devices.map((d) =>
      d.id === deviceId
        ? {
            ...d,
            repairs: [
              ...d.repairs,
              { ...repair, id: `r-${Math.random().toString(36).slice(2, 6)}`, date: new Date().toISOString().slice(0, 10) },
            ],
          }
        : d
    );
    emit();
  },
  subscribe: (cb: () => void) => {
    listeners.add(cb);
    return () => listeners.delete(cb);
  },
};

export function useDevices() {
  return useSyncExternalStore(
    deviceStore.subscribe,
    () => deviceStore.getAll(),
    () => mockDevices
  );
}
