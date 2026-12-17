import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SEED_DEVICES, SEED_UPDATE_SUPPORTS, SEED_TIPS } from './seedData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export interface Brand {
  id: string;
  name: string;
  color: string;
  description: string;
  country: string;
  founded: number | null;
  image_url: string;
}

export interface Device {
  id: string;
  brand_id: string;
  name: string;
  release_year: number;
  price_huf: number;
  new_price_huf: number | null;
  used_price_huf: number;
  processor: string;
  ram_gb: number;
  storage_gb: number;
  battery_mah: number;
  display: string;
  camera: string;
  weight_g: number;
  os: string;
  strengths: string;
  weaknesses: string;
  brands: Brand;
}

export interface UpdateSupport {
  id: string;
  device_id: string;
  os_updates_until: number;
  security_updates_until: number;
  os_label: string;
  notes: string;
}

export interface Tip {
  id: string;
  title: string;
  body: string;
  category: 'exchange' | 'buying' | 'general' | string;
  author: string;
}

function normalizeDevice(d: Device): Device {
  const used = d.used_price_huf ?? d.price_huf;
  const newP = d.new_price_huf !== undefined ? d.new_price_huf : d.release_year >= 2023 ? d.price_huf : null;
  return {
    ...d,
    new_price_huf: newP,
    used_price_huf: used,
  };
}

export async function fetchDevices(): Promise<Device[]> {
  if (!supabase) {
    return [...SEED_DEVICES].sort((a, b) => b.release_year - a.release_year || a.brands.name.localeCompare(b.brands.name));
  }
  try {
    const { data, error } = await supabase
      .from('devices')
      .select('*, brands(*)')
      .order('release_year', { ascending: false });

    if (error) throw error;
    const rows = (data ?? []) as Device[];
    return rows.length > 0 ? rows.map(normalizeDevice) : [...SEED_DEVICES];
  } catch (err) {
    console.warn('[AI Studio] Supabase offline — using bundled device catalog', err);
    return [...SEED_DEVICES].sort((a, b) => b.release_year - a.release_year || a.brands.name.localeCompare(b.brands.name));
  }
}

export async function fetchUpdateSupports(): Promise<UpdateSupport[]> {
  if (!supabase) {
    return SEED_UPDATE_SUPPORTS;
  }
  try {
    const { data, error } = await supabase.from('update_supports').select('*');
    if (error) throw error;
    const rows = (data ?? []) as UpdateSupport[];
    return rows.length > 0 ? rows : SEED_UPDATE_SUPPORTS;
  } catch (err) {
    console.warn('[AI Studio] Supabase offline — using bundled update support data', err);
    return SEED_UPDATE_SUPPORTS;
  }
}

export async function fetchTips(): Promise<Tip[]> {
  if (!supabase) {
    return SEED_TIPS;
  }
  try {
    const { data, error } = await supabase.from('tips').select('*').order('created_at', { ascending: true });
    if (error) throw error;
    const rows = (data ?? []) as Tip[];
    return rows.length > 0 ? rows : SEED_TIPS;
  } catch (err) {
    console.warn('[AI Studio] Supabase offline — using bundled tips', err);
    return SEED_TIPS;
  }
}

export function formatHuf(value: number): string {
  return new Intl.NumberFormat('hu-HU', { style: 'currency', currency: 'HUF', maximumFractionDigits: 0 }).format(value);
}

export function formatNewPrice(newPrice: number | null): string {
  return newPrice !== null ? formatHuf(newPrice) : 'Újonnan kifutott';
}
