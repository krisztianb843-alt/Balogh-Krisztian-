import type { Device, UpdateSupport } from './supabase';
import { formatHuf, formatNewPrice } from './supabase';

export const CURRENT_YEAR = 2026;

export type BuyCondition = 'new' | 'used';
export type CurrentCondition = 'good' | 'worn_battery' | 'damaged';

export interface SwapOptions {
  buyCondition?: BuyCondition;
  currentCondition?: CurrentCondition;
}

export interface SwapAdvice {
  verdict: 'keep' | 'consider' | 'swap';
  headline: string;
  reasons: string[];
  oldResaleHuf: number;
  targetPriceHuf: number;
  netCostHuf: number;
  targetIsUsedFallback: boolean;
}

export function yearsOfOsSupport(device: Device, updates: UpdateSupport[]): number | null {
  const u = updates.find((x) => x.device_id === device.id);
  if (!u) return null;
  return u.os_updates_until - device.release_year;
}

export function yearsOfSecuritySupport(device: Device, updates: UpdateSupport[]): number | null {
  const u = updates.find((x) => x.device_id === device.id);
  if (!u) return null;
  return u.security_updates_until - device.release_year;
}

export function updatesRemaining(device: Device, updates: UpdateSupport[]): number | null {
  const u = updates.find((x) => x.device_id === device.id);
  if (!u) return null;
  return Math.max(0, u.security_updates_until - CURRENT_YEAR);
}

export function swapAdvice(
  oldDevice: Device,
  newDevice: Device,
  updates: UpdateSupport[],
  options: SwapOptions = {}
): SwapAdvice {
  const buyCondition = options.buyCondition ?? 'new';
  const currentCondition = options.currentCondition ?? 'good';

  const resaleMultiplier =
    currentCondition === 'good' ? 1 : currentCondition === 'worn_battery' ? 0.8 : 0.55;
  const oldResaleHuf = Math.round((oldDevice.used_price_huf * resaleMultiplier) / 1000) * 1000;

  const targetIsUsedFallback = buyCondition === 'new' && newDevice.new_price_huf === null;
  const targetPriceHuf =
    buyCondition === 'new' && newDevice.new_price_huf !== null
      ? newDevice.new_price_huf
      : newDevice.used_price_huf;
  const netCostHuf = targetPriceHuf - oldResaleHuf;

  const oldRemaining = updatesRemaining(oldDevice, updates);
  const newRemaining = updatesRemaining(newDevice, updates);
  const yearsGain =
    newRemaining !== null && oldRemaining !== null ? newRemaining - oldRemaining : 0;
  const oldSecDone = oldRemaining !== null && oldRemaining <= 0;

  const reasons: string[] = [];
  let score = 0;

  if (oldSecDone) {
    score += 3;
    reasons.push(
      'A régi készülék már nem kap biztonsági frissítést, ami 2026-ban a banki és fizetős alkalmazásoknál is kockázatot jelenthet.'
    );
  } else if (oldRemaining !== null && oldRemaining <= 1) {
    score += 1;
    reasons.push(`A régi készülék már csak kb. ${oldRemaining} évig kap biztonsági frissítést, lassan időszerű a váltás.`);
  } else if (oldRemaining !== null) {
    score -= 1;
    reasons.push(
      `A jelenlegi készüléked még kb. ${oldRemaining} évig kap biztonsági frissítést, így szoftveresen még biztonságos.`
    );
  }

  if (currentCondition === 'worn_battery') {
    if (oldRemaining !== null && oldRemaining >= 2 && oldDevice.ram_gb >= 6) {
      reasons.push(
        'Mivel a mostani telefonod még gyors és több évig frissül, egy 20–35 000 Ft-os szakszervizes akkucsere olcsóbb alternatíva lehet.'
      );
    } else {
      score += 1;
      reasons.push('Az elhasználódott akkumulátor mellett az elöregedő hardver miatt már érdemesebb újabb modellre váltani.');
    }
  } else if (currentCondition === 'damaged') {
    score += 1;
    reasons.push('Sérült készülék javítása (kijelző/hátlap) sokszor többe kerül, mint a telefon használt értéke – jobb a csere.');
  }

  if (yearsGain >= 3) {
    score += 1;
    reasons.push(`Az új készülékkel kb. ${yearsGain} évvel tovább kapsz biztonsági frissítéseket.`);
  } else if (yearsGain <= 0 && !oldSecDone) {
    score -= 1;
    reasons.push('A kiszemelt modell szoftvertámogatása nem tart tovább a mostani telefonodénál.');
  }

  if (oldDevice.ram_gb <= 4 && newDevice.ram_gb >= 8) {
    score += 2;
    reasons.push(
      `Nagy ugrás a sebességben: ${oldDevice.ram_gb} GB helyett ${newDevice.ram_gb} GB memória, ami ma már érezhetően gördülékenyebb.`
    );
  } else if (newDevice.ram_gb > oldDevice.ram_gb) {
    score += 1;
    reasons.push(`Több memória (${newDevice.ram_gb} GB vs. ${oldDevice.ram_gb} GB) a gördülékenyebb mindennapi használathoz.`);
  }

  if (newDevice.battery_mah > oldDevice.battery_mah * 1.15) {
    score += 1;
    reasons.push(
      `Érezhetően nagyobb akkumulátor (${newDevice.battery_mah} mAh vs. ${oldDevice.battery_mah} mAh), hosszabb valós üzemidővel.`
    );
  }

  if (newDevice.release_year - oldDevice.release_year >= 3) {
    score += 1;
    reasons.push(
      `${newDevice.release_year - oldDevice.release_year} év generációs különbség: jobb éjszakai fotók, fényesebb kijelző és takarékosabb chip.`
    );
  }

  if (newDevice.brands.name === 'Huawei' && newDevice.release_year >= 2020) {
    score -= 1;
    reasons.push(
      'Fontos valós szempont: ez a Huawei modell gyári Google-szolgáltatások (Play Áruház, Google Pay) nélkül érkezik.'
    );
  }

  if (netCostHuf <= 0) {
    score += 1;
    reasons.push(
      `A régi telefonod beszámításával (~${formatHuf(oldResaleHuf)}) gyakorlatilag ráfizetés nélkül válthatsz.`
    );
  } else if (netCostHuf > 240000) {
    score -= 1;
    reasons.push(
      `A régi telefon eladása (~${formatHuf(oldResaleHuf)}) után is kb. ${formatHuf(netCostHuf)} valós ráfizetésre kell számítani.`
    );
  } else {
    reasons.push(
      `A régi készüléked eladásával (~${formatHuf(oldResaleHuf)}) a valós ráfizetés kb. ${formatHuf(netCostHuf)}.`
    );
  }

  let verdict: SwapAdvice['verdict'] = 'consider';
  if (score >= 3) verdict = 'swap';
  else if (score <= 0) verdict = 'keep';

  const headline =
    verdict === 'swap'
      ? `Érdemes cserélni: a ${newDevice.brands.name} ${newDevice.name} érezhető előrelépés.`
      : verdict === 'keep'
        ? 'A régi készüléked még jól bírja: a csere most nem sürgős.'
        : 'Mérlegeld: a csere hoz előrelépést, de nem feltétlenül muszáj most lépni.';

  return {
    verdict,
    headline,
    reasons,
    oldResaleHuf,
    targetPriceHuf,
    netCostHuf,
    targetIsUsedFallback,
  };
}

export function normalizeName(s: string): string {
  const cleaned = s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return cleaned
    .replace(/\bxaomi\b|\bxiomi\b|\bxiaom\b/g, 'xiaomi')
    .replace(/\bhuavei\b|\bhuawai\b|\bhuawey\b/g, 'huawei')
    .replace(/\bhonnor\b/g, 'honor')
    .replace(/\bgalaxi\b|\bgalax\b/g, 'galaxy')
    .replace(/\bsamung\b|\bsmasung\b|\bsamzung\b/g, 'samsung')
    .replace(/\bmoto\b|\bmotorolla\b/g, 'motorola')
    .replace(/\bifon\b|\biphne\b|\biphon\b/g, 'iphone')
    .replace(/\bpikszel\b/g, 'pixel')
    .replace(/\bonplus\b|\bone plus\b/g, 'oneplus');
}

export interface DeviceMatch {
  device: Device;
  score: number;
}

export function findBrandMatch(query: string, devices: Device[]): Device['brands'] | null {
  const q = normalizeName(query);
  if (!q) return null;
  const tokens = q.split(' ').filter((t) => t.length >= 2);
  const aliases: Record<string, string> = {
    iphone: 'apple',
    apple: 'apple',
    ipad: 'apple',
    galaxy: 'samsung',
    samsung: 'samsung',
    redmi: 'xiaomi',
    poco: 'xiaomi',
    xiaomi: 'xiaomi',
    pura: 'huawei',
    nova: 'huawei',
    mate: 'huawei',
    huawei: 'huawei',
    honor: 'honor',
    magic: 'honor',
    edge: 'motorola',
    razr: 'motorola',
    motorola: 'motorola',
    pixel: 'google',
    google: 'google',
    nord: 'oneplus',
    oneplus: 'oneplus',
  };

  for (const t of tokens) {
    const brandName = aliases[t];
    if (brandName) {
      const found = devices.find((d) => d.brands.name.toLowerCase() === brandName);
      if (found) return found.brands;
    }
  }
  return null;
}

export function findDeviceMatches(query: string, devices: Device[], limit = 10): DeviceMatch[] {
  const q = normalizeName(query);
  if (!q) return [];
  const matches: DeviceMatch[] = [];
  for (const device of devices) {
    const full = normalizeName(`${device.brands.name} ${device.name}`);
    const name = normalizeName(device.name);
    let score = 0;
    if (full === q || name === q) score = 100;
    else if (full.startsWith(q) || name.startsWith(q)) score = 90;
    else if (full.includes(q) || q.includes(full)) score = 80;
    else if (name.includes(q) || q.includes(name)) score = 75;
    else {
      const tokens = q.split(' ').filter((t) => t.length >= 2);
      const haystack = `${full} ${name}`;
      const hit = tokens.filter((t) => haystack.includes(t)).length;
      if (hit > 0) score = (hit / Math.max(1, tokens.length)) * 65;
    }
    if (score > 0) matches.push({ device, score });
  }
  return matches
    .sort((a, b) => b.score - a.score || a.device.name.length - b.device.name.length || b.device.release_year - a.device.release_year)
    .slice(0, limit);
}

export function similarDevices(device: Device, devices: Device[], limit = 3): Device[] {
  return devices
    .filter((d) => d.id !== device.id)
    .map((d) => ({
      d,
      sim:
        (d.brand_id === device.brand_id ? 1 : 0) +
        (Math.abs(d.release_year - device.release_year) <= 1 ? 2 : 0) +
        (Math.abs(d.used_price_huf - device.used_price_huf) <= Math.max(45000, device.used_price_huf * 0.35) ? 2 : 0),
    }))
    .filter((x) => x.sim >= 2)
    .sort((a, b) => b.sim - a.sim || Math.abs(a.d.used_price_huf - device.used_price_huf) - Math.abs(b.d.used_price_huf - device.used_price_huf))
    .slice(0, limit)
    .map((x) => x.d);
}

export interface SwapCandidate {
  device: Device;
  advice: SwapAdvice;
}

export function rankSwapCandidates(oldDevice: Device, devices: Device[], updates: UpdateSupport[], limit = 3): SwapCandidate[] {
  return devices
    .filter((d) => d.id !== oldDevice.id && d.release_year >= oldDevice.release_year)
    .map((d) => {
      const advice = swapAdvice(oldDevice, d, updates, { buyCondition: d.new_price_huf ? 'new' : 'used' });
      const score =
        (advice.verdict === 'swap' ? 3 : advice.verdict === 'consider' ? 2 : 1) * 100 +
        advice.reasons.length * 10 -
        Math.abs(d.used_price_huf - oldDevice.used_price_huf) / 80000;
      return { device: d, advice, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function comparisonRows(a: Device, b: Device, updates: UpdateSupport[]) {
  const rows: { label: string; a: string; b: string; better: 'a' | 'b' | 'even' }[] = [];
  const push = (label: string, va: string | number, vb: string | number, better: 'a' | 'b' | 'even') =>
    rows.push({ label, a: String(va), b: String(vb), better });

  push('Megjelenés éve', a.release_year, b.release_year, a.release_year === b.release_year ? 'even' : a.release_year > b.release_year ? 'a' : 'b');

  const newBetter: 'a' | 'b' | 'even' =
    a.new_price_huf !== null && b.new_price_huf !== null
      ? a.new_price_huf === b.new_price_huf
        ? 'even'
        : a.new_price_huf < b.new_price_huf
          ? 'a'
          : 'b'
      : 'even';
  push('Új ár (2026)', formatNewPrice(a.new_price_huf), formatNewPrice(b.new_price_huf), newBetter);

  push(
    'Használt piaci ár',
    formatHuf(a.used_price_huf),
    formatHuf(b.used_price_huf),
    a.used_price_huf === b.used_price_huf ? 'even' : a.used_price_huf < b.used_price_huf ? 'a' : 'b'
  );

  push('Processzor', a.processor, b.processor, 'even');
  push('Memória', `${a.ram_gb} GB`, `${b.ram_gb} GB`, a.ram_gb === b.ram_gb ? 'even' : a.ram_gb > b.ram_gb ? 'a' : 'b');
  push('Tárhely', `${a.storage_gb} GB`, `${b.storage_gb} GB`, a.storage_gb === b.storage_gb ? 'even' : a.storage_gb > b.storage_gb ? 'a' : 'b');
  push('Akkumulátor', `${a.battery_mah} mAh`, `${b.battery_mah} mAh`, a.battery_mah === b.battery_mah ? 'even' : a.battery_mah > b.battery_mah ? 'a' : 'b');
  push('Kijelző', a.display, b.display, 'even');
  push('Kamera', a.camera, b.camera, 'even');
  push('Súly', `${a.weight_g} g`, `${b.weight_g} g`, a.weight_g === b.weight_g ? 'even' : a.weight_g < b.weight_g ? 'a' : 'b');

  const ua = updates.find((u) => u.device_id === a.id);
  const ub = updates.find((u) => u.device_id === b.id);
  const osA = ua ? `${ua.os_updates_until}-ig` : 'nincs adat';
  const osB = ub ? `${ub.os_updates_until}-ig` : 'nincs adat';
  push('OS frissítés', osA, osB, ua && ub ? (ua.os_updates_until === ub.os_updates_until ? 'even' : ua.os_updates_until > ub.os_updates_until ? 'a' : 'b') : 'even');

  const secA = ua ? `${ua.security_updates_until}-ig` : 'nincs adat';
  const secB = ub ? `${ub.security_updates_until}-ig` : 'nincs adat';
  push('Biztonsági frissítés', secA, secB, ua && ub ? (ua.security_updates_until === ub.security_updates_until ? 'even' : ua.security_updates_until > ub.security_updates_until ? 'a' : 'b') : 'even');

  return rows;
}
