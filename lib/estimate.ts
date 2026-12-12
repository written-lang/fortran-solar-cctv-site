export type QuoteService = "solar" | "battery" | "cctv" | "ev-charger" | "electric-fence" | "electrical-wiring" | "electrical-engineering" | "bundle";
export type QuotePropertyType = "residential" | "commercial" | "industrial";
export type QuoteSystem = {
  solarSizeKwp: number;
  batteryCapacityKwh: number;
  cameraCount: number;
  evChargerCount: number;
  fenceLengthMetres: number;
  wiringPoints: number;
};
export type QuoteEstimate = { pricingStatus: "assessment-required" };

export function calculateEstimate(): QuoteEstimate {
  return { pricingStatus: "assessment-required" };
}
