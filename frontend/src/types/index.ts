export type DataClass = "LIVE" | "HISTORICAL" | "SIMULATED";
export type Risk = "LOW" | "MODERATE" | "HIGH" | "SEVERE";
export interface Cell { id: string; region: string; lat: number; lon: number; detected_at: string; heading_deg: number; speed_kmh: number;
  reflectivity_dbz: number; cloud_top_temp_c: number; lightning_count_30m: number; cape_jkg: number; intensity: string; data_class: DataClass }
export interface Strike { id: string; lat: number; lon: number; time: string; type: string; region: string; data_class: DataClass }
export interface Summary { updated_at: string; active_cells: number; lightning_events_30m: number; high_risk_regions: number;
  areas_under_warning: number; sources_live: number; sources_total: number }
export interface Nowcast { prediction_id?: number; cell_id: string; region: string; horizon_min: string; probability: number; risk: Risk;
  heading_deg: number; speed_kmh: number; calibrated_confidence: number | null; contributions: { input: string; value: number; weight: number }[];
  missing_inputs: string[]; explanation: string; advice: string; model: { name: string; version: string; trained: boolean };
  inferred_at?: string; data_class: DataClass }
export interface Alert { pk: number; id: string; region: string; category: string; severity: Risk; window: string; text: string;
  status: string; data_class: DataClass; issued_at: string; verified: boolean }
export interface Source { name: string; kind: string; status: string; reason: string; fallback: string }
export interface Weather { region: string; temp_c: number; humidity_pct: number; wind_kmh: number; rain_mm_h: number }
