import { useEffect, useMemo, useState } from 'react';
import {
  Smartphone, GitCompareArrows, CalendarClock, Lightbulb, Scale, ArrowRight,
  CheckCircle2, MinusCircle, AlertTriangle, RefreshCw, ShieldCheck, Sparkles, X, Search, LayoutGrid,
} from 'lucide-react';
import {
  fetchDevices, fetchUpdateSupports, fetchTips, formatHuf, formatNewPrice,
  type Device, type UpdateSupport, type Tip,
} from './lib/supabase';
import {
  CURRENT_YEAR, swapAdvice, comparisonRows, findDeviceMatches, findBrandMatch, similarDevices, rankSwapCandidates,
  normalizeName, type SwapAdvice, type BuyCondition, type CurrentCondition,
} from './lib/compare';
import { getDeviceVisual } from './lib/deviceVisual';
import { DeviceImage } from './components/DeviceImage';

type Tab = 'compare' | 'all' | 'updates' | 'advice' | 'identify' | 'tips';

const TABS: { id: Tab; label: string; icon: typeof Smartphone }[] = [
  { id: 'compare', label: 'Összehasonlítás', icon: Scale },
  { id: 'all', label: 'Összes készülék', icon: LayoutGrid },
  { id: 'updates', label: 'Frissítések', icon: CalendarClock },
  { id: 'advice', label: 'Csere-tanács', icon: GitCompareArrows },
  { id: 'identify', label: 'Felismerés', icon: Search },
  { id: 'tips', label: 'Tudástár', icon: Lightbulb },
];

const CATEGORY_LABELS: Record<string, string> = {
  exchange: 'Csere',
  buying: 'Vásárlás',
  general: 'Általános',
};

const CURRENT_CONDITIONS: { id: CurrentCondition; label: string }[] = [
  { id: 'good', label: 'Jó állapotú' },
  { id: 'worn_battery', label: 'Gyenge akku (<80%)' },
  { id: 'damaged', label: 'Sérült / karcos' },
];

const BUY_CONDITIONS: { id: BuyCondition; label: string }[] = [
  { id: 'new', label: 'Újonnan venném' },
  { id: 'used', label: 'Használtan venném' },
];

export default function App() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [updates, setUpdates] = useState<UpdateSupport[]>([]);
  const [tips, setTips] = useState<Tip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('compare');
  const [selectedA, setSelectedA] = useState<string | null>(null);
  const [selectedB, setSelectedB] = useState<string | null>(null);
  const [identifyQuery, setIdentifyQuery] = useState<string>('');

  useEffect(() => {
    (async () => {
      try {
        const [d, u, t] = await Promise.all([fetchDevices(), fetchUpdateSupports(), fetchTips()]);
        setDevices(d);
        setUpdates(u);
        setTips(t);
        if (d.length >= 2) {
          setSelectedA(d[0].id);
          setSelectedB(d[1].id);
        }
      } catch {
        setError('Nem sikerült betölteni az adatokat. Ellenőrizd a kapcsolatot, és próbáld újra.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-slate-600">
          <RefreshCw className="w-8 h-8 animate-spin text-sky-600" />
          <p>Adatok betöltése...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="bg-white border border-red-200 rounded-2xl p-8 max-w-md text-center shadow-sm">
          <AlertTriangle className="w-10 h-10 text-red-600 mx-auto mb-4" />
          <p className="text-slate-700 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-medium transition-colors"
          >
            Újrapróbálás
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header deviceCount={devices.length} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-24">
        <nav className="flex gap-1.5 sm:gap-2 overflow-x-auto py-3.5 -mx-4 px-4 sm:mx-0 sm:px-0 mb-6 sticky top-0 bg-white/95 backdrop-blur border-b border-slate-200 z-10">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                tab === id
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </nav>

        {tab === 'compare' && (
          <CompareTab devices={devices} updates={updates} selectedA={selectedA} selectedB={selectedB}
            onSelectA={setSelectedA} onSelectB={setSelectedB} />
        )}
        {tab === 'all' && (
          <AllDevicesTab
            devices={devices}
            updates={updates}
            onCompare={(id) => {
              setSelectedA(id);
              if (selectedB === id) {
                const other = devices.find((d) => d.id !== id);
                if (other) setSelectedB(other.id);
              }
              setTab('compare');
            }}
            onAdvice={(id) => {
              setSelectedA(id);
              setTab('advice');
            }}
            onInspect={(d) => {
              setIdentifyQuery(`${d.brands.name} ${d.name}`);
              setTab('identify');
            }}
          />
        )}
        {tab === 'updates' && <UpdatesTab devices={devices} updates={updates} />}
        {tab === 'advice' && (
          <AdviceTab devices={devices} updates={updates} selectedA={selectedA} selectedB={selectedB}
            onSelectA={setSelectedA} onSelectB={setSelectedB} />
        )}
        {tab === 'identify' && (
          <IdentifyTab
            devices={devices}
            updates={updates}
            query={identifyQuery}
            onQueryChange={setIdentifyQuery}
            onUseInAdvice={(id) => { setSelectedA(id); setTab('advice'); }}
          />
        )}
        {tab === 'tips' && <TipsTab tips={tips} />}
      </main>
    </div>
  );
}

function Header({ deviceCount }: { deviceCount: number }) {
  return (
    <header className="pt-10 pb-3 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-11 h-11 rounded-2xl bg-sky-600 flex items-center justify-center shadow-sm">
          <Smartphone className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Készülék Bölcső</h1>
      </div>
      <p className="text-slate-600 leading-relaxed max-w-3xl">
        Hasonlíts össze {deviceCount} népszerű készüléket (Apple, Samsung, Xiaomi, Huawei, Honor, Motorola, Google, OnePlus):
        készülék-specifikus látvány, valós új és használt piaci árak, szoftverfrissítések és csere-tanácsadás.
      </p>
    </header>
  );
}

function DeviceSelect({ label, value, onChange, devices, accent }: {
  label: string; value: string | null; onChange: (id: string) => void; devices: Device[]; accent: string;
}) {
  const grouped = useMemo(() => {
    const map = new Map<string, Device[]>();
    for (const d of devices) {
      const list = map.get(d.brands.name) ?? [];
      list.push(d);
      map.set(d.brands.name, list);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [devices]);

  return (
    <label className="block">
      <span className={`text-xs font-semibold uppercase tracking-wider ${accent}`}>{label}</span>
      <select
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full bg-white border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 rounded-xl px-4 py-3 text-slate-900 outline-none transition shadow-sm"
      >
        {grouped.map(([brandName, list]) => (
          <optgroup key={brandName} label={brandName}>
            {list.map((d) => (
              <option key={d.id} value={d.id}>
                {d.brands.name} {d.name} ({d.release_year}) · Használt: {formatHuf(d.used_price_huf)}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

function CompareTab({ devices, updates, selectedA, selectedB, onSelectA, onSelectB }: {
  devices: Device[]; updates: UpdateSupport[]; selectedA: string | null; selectedB: string | null;
  onSelectA: (id: string) => void; onSelectB: (id: string) => void;
}) {
  const a = devices.find((d) => d.id === selectedA);
  const b = devices.find((d) => d.id === selectedB);
  if (!a || !b || a.id === b.id) {
    return (
      <section>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <DeviceSelect label="Első készülék" value={selectedA} onChange={onSelectA} devices={devices} accent="text-sky-700" />
          <DeviceSelect label="Második készülék" value={selectedB} onChange={onSelectB} devices={devices} accent="text-emerald-700" />
        </div>
        <EmptyHint text="Válassz két különböző készüléket az összehasonlításhoz." />
      </section>
    );
  }
  const rows = comparisonRows(a, b, updates);
  const visA = getDeviceVisual(a);
  const visB = getDeviceVisual(b);

  return (
    <section>
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <DeviceSelect label="Első készülék" value={selectedA} onChange={onSelectA} devices={devices} accent="text-sky-700" />
        <DeviceSelect label="Második készülék" value={selectedB} onChange={onSelectB} devices={devices} accent="text-emerald-700" />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="grid grid-cols-3 gap-2 p-4 sm:p-5 border-b border-slate-200 bg-slate-50 items-center">
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">Szempont</div>
          <div className="flex flex-col items-center gap-2 text-center">
            <DeviceImage device={a} size="md" />
            <div>
              <div className="font-semibold text-sky-700 text-sm sm:text-base">{a.brands.name} {a.name}</div>
              <div className="text-xs text-slate-500">{visA.finishLabel}</div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 text-center">
            <DeviceImage device={b} size="md" />
            <div>
              <div className="font-semibold text-emerald-700 text-sm sm:text-base">{b.brands.name} {b.name}</div>
              <div className="text-xs text-slate-500">{visB.finishLabel}</div>
            </div>
          </div>
        </div>
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-3 gap-2 px-4 sm:px-5 py-3.5 border-b border-slate-100 last:border-0 text-sm hover:bg-slate-50/70 transition-colors tabular-nums">
            <div className="text-slate-500 font-medium">{r.label}</div>
            <div className={`text-center ${r.better === 'a' ? 'text-sky-700 font-semibold' : 'text-slate-700'}`}>{r.a}</div>
            <div className={`text-center ${r.better === 'b' ? 'text-emerald-700 font-semibold' : 'text-slate-700'}`}>{r.b}</div>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mt-6">
        <ProsConsCard title={`${a.brands.name} ${a.name}`} strengths={a.strengths} weaknesses={a.weaknesses} tone="sky" />
        <ProsConsCard title={`${b.brands.name} ${b.name}`} strengths={b.strengths} weaknesses={b.weaknesses} tone="emerald" />
      </div>
    </section>
  );
}

function ProsConsCard({ title, strengths, weaknesses, tone }: {
  title: string; strengths: string; weaknesses: string; tone: 'sky' | 'emerald';
}) {
  const toneCls = tone === 'sky' ? 'text-sky-700 border-sky-200' : 'text-emerald-700 border-emerald-200';
  return (
    <div className={`bg-white rounded-2xl border p-5 shadow-sm ${toneCls}`}>
      <h3 className={`font-semibold mb-3 ${toneCls.split(' ')[0]}`}>{title}</h3>
      <div className="space-y-2 text-sm">
        <p className="flex gap-2 text-slate-700"><CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600" />{strengths}</p>
        <p className="flex gap-2 text-slate-700"><MinusCircle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />{weaknesses}</p>
      </div>
    </div>
  );
}

type SortMode = 'newest' | 'name' | 'used_asc' | 'used_desc';

function AllDevicesTab({
  devices, updates, onCompare, onAdvice, onInspect,
}: {
  devices: Device[];
  updates: UpdateSupport[];
  onCompare: (id: string) => void;
  onAdvice: (id: string) => void;
  onInspect: (d: Device) => void;
}) {
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortMode>('newest');

  const brands = useMemo(() => {
    const names = Array.from(new Set(devices.map((d) => d.brands.name))).sort();
    return ['all', ...names];
  }, [devices]);

  const list = useMemo(() => {
    const q = normalizeName(searchTerm);
    const filtered = devices.filter((d) => {
      if (brandFilter !== 'all' && d.brands.name !== brandFilter) return false;
      if (!q) return true;
      return normalizeName(`${d.brands.name} ${d.name} ${d.processor}`).includes(q);
    });
    return [...filtered].sort((a, b) => {
      if (sortBy === 'newest') {
        return b.release_year - a.release_year || b.used_price_huf - a.used_price_huf;
      }
      if (sortBy === 'used_asc') {
        return a.used_price_huf - b.used_price_huf;
      }
      if (sortBy === 'used_desc') {
        return b.used_price_huf - a.used_price_huf;
      }
      return `${a.brands.name} ${a.name}`.localeCompare(`${b.brands.name} ${b.name}`);
    });
  }, [devices, brandFilter, searchTerm, sortBy]);

  return (
    <section>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        <div className="text-sm text-slate-600 tabular-nums">
          Összesen <span className="font-semibold text-slate-900">{list.length}</span> készülék látható egyszerre, lefelé görgetve
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Szűrés (pl. iPhone 18, S25, Honor)..."
              className="w-full bg-white border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 rounded-xl pl-9 pr-8 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label="Szűrés törlése"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            aria-label="Rendezés"
            className="bg-white border border-slate-300 focus:border-sky-600 rounded-xl px-3 py-2 text-sm text-slate-900 outline-none"
          >
            <option value="newest">Legújabbak elől</option>
            <option value="used_desc">Használt ár (csökkenő)</option>
            <option value="used_asc">Használt ár (növekvő)</option>
            <option value="name">Név szerint (A–Z)</option>
          </select>
        </div>
      </div>

      <div className="flex gap-1.5 flex-wrap mb-6">
        {brands.map((b) => (
          <button
            key={b}
            onClick={() => setBrandFilter(b)}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              brandFilter === b
                ? 'bg-sky-600 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            {b === 'all' ? `Összes márka (${devices.length})` : b}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <EmptyHint text="Nincs a szűrésnek megfelelő készülék." />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {list.map((d) => {
            const u = updates.find((x) => x.device_id === d.id);
            const visual = getDeviceVisual(d);
            const secLeft = u ? u.security_updates_until - CURRENT_YEAR : 0;
            return (
              <article
                key={d.id}
                className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm hover:border-sky-300 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <DeviceImage device={d} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.brands.color }} />
                        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 truncate">
                          {d.brands.name} · {d.release_year}
                        </span>
                      </div>
                      {u && (
                        <span className={`text-xs font-medium tabular-nums shrink-0 ${
                          secLeft > 1 ? 'text-emerald-700' : secLeft > 0 ? 'text-amber-700' : 'text-red-700'
                        }`}>
                          {secLeft > 0 ? `${u.security_updates_until}-ig frissül` : 'Frissítés lejárt'}
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-slate-900 mt-0.5 truncate">
                      {d.brands.name} {d.name}
                    </h3>
                    <div className="text-xs text-slate-500 mt-0.5 truncate">{visual.finishLabel}</div>
                    <div className="text-xs text-slate-600 mt-2 leading-relaxed tabular-nums">
                      {d.display} · {d.camera} · {d.ram_gb} GB / {d.storage_gb} GB · {d.battery_mah} mAh
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-4 text-xs sm:text-sm tabular-nums">
                    <div>
                      <span className="text-slate-500">Új ár: </span>
                      <span className="font-semibold text-slate-900">{formatNewPrice(d.new_price_huf)}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Használt: </span>
                      <span className="font-semibold text-sky-700">{formatHuf(d.used_price_huf)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onInspect(d)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
                    >
                      Részletek
                    </button>
                    <button
                      onClick={() => onCompare(d.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-colors whitespace-nowrap shrink-0"
                    >
                      Összehasonlítás
                    </button>
                    <button
                      onClick={() => onAdvice(d.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-sky-600 hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
                    >
                      Csere
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function UpdatesTab({ devices, updates }: { devices: Device[]; updates: UpdateSupport[] }) {
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const brands = useMemo(() => {
    const names = Array.from(new Set(devices.map((d) => d.brands.name))).sort();
    return ['all', ...names];
  }, [devices]);

  const filteredDevices = useMemo(() => {
    const q = normalizeName(searchTerm);
    return devices.filter((d) => {
      if (brandFilter !== 'all' && d.brands.name !== brandFilter) return false;
      if (!q) return true;
      return normalizeName(`${d.brands.name} ${d.name}`).includes(q);
    });
  }, [devices, brandFilter, searchTerm]);

  return (
    <section>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 text-slate-600 text-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          {CURRENT_YEAR}. év szerint · {filteredDevices.length} készülék megjelenítve
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Keresés (pl. Honor, Pura, Moto)..."
            className="w-full bg-white border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex gap-1.5 flex-wrap mb-5">
        {brands.map((b) => (
          <button
            key={b}
            onClick={() => setBrandFilter(b)}
            className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              brandFilter === b
                ? 'bg-sky-600 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            {b === 'all' ? 'Összes márka' : b}
          </button>
        ))}
      </div>

      {filteredDevices.length === 0 ? (
        <EmptyHint text="Nincs a szűrésnek megfelelő készülék." />
      ) : (
        <div className="space-y-4">
          {filteredDevices.map((d) => {
            const u = updates.find((x) => x.device_id === d.id);
            if (!u) return null;
            const secLeft = u.security_updates_until - CURRENT_YEAR;
            const total = u.security_updates_until - d.release_year;
            const progress = Math.min(1, Math.max(0, (CURRENT_YEAR - d.release_year) / Math.max(1, total)));
            return (
              <div key={d.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 font-semibold text-slate-900">
                    <DeviceImage device={d} size="sm" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.brands.color }} />
                        <span>{d.brands.name} {d.name}</span>
                        <span className="text-slate-500 font-normal text-sm tabular-nums">({d.release_year})</span>
                      </div>
                      <div className="text-xs font-normal text-slate-500 mt-0.5">{getDeviceVisual(d).finishLabel}</div>
                    </div>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-md font-medium tabular-nums ${
                    secLeft > 1
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : secLeft > 0
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-red-50 text-red-700 border border-red-200'
                  }`}>
                    {secLeft > 0 ? `Még ~${secLeft} év frissítés` : 'Frissítés lejárt'}
                  </span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden mb-3">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${secLeft > 1 ? 'bg-emerald-500' : secLeft > 0 ? 'bg-amber-500' : 'bg-red-500'}`}
                    style={{ width: `${Math.round(progress * 100)}%` }}
                  />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-sm tabular-nums">
                  <Info label="Új ár" value={formatNewPrice(d.new_price_huf)} />
                  <Info label="Használt ár" value={formatHuf(d.used_price_huf)} />
                  <Info label="OS frissítés" value={`${u.os_updates_until}-ig`} />
                  <Info label="Biztonsági frissítés" value={`${u.security_updates_until}-ig`} />
                  <Info label="Frissítési szint" value={u.os_label} />
                  <Info label="Megjegyzés" value={u.notes} wide />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

function Info({ label, value, wide }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={wide ? 'col-span-2 sm:col-span-5' : ''}>
      <div className="text-xs text-slate-500 uppercase tracking-wide">{label}</div>
      <div className="text-slate-900 mt-0.5">{value}</div>
    </div>
  );
}

function AdviceTab({ devices, updates, selectedA, selectedB, onSelectA, onSelectB }: {
  devices: Device[]; updates: UpdateSupport[]; selectedA: string | null; selectedB: string | null;
  onSelectA: (id: string) => void; onSelectB: (id: string) => void;
}) {
  const [dismissed, setDismissed] = useState(false);
  const [currentCondition, setCurrentCondition] = useState<CurrentCondition>('good');
  const [buyCondition, setBuyCondition] = useState<BuyCondition>('new');

  const oldD = devices.find((d) => d.id === selectedA);
  const newD = devices.find((d) => d.id === selectedB);

  let advice: SwapAdvice | null = null;
  if (oldD && newD && oldD.id !== newD.id) {
    advice = swapAdvice(oldD, newD, updates, { currentCondition, buyCondition });
  }

  const oldLabel = oldD ? `${oldD.brands.name} ${oldD.name}` : '';
  const newLabel = newD ? `${newD.brands.name} ${newD.name}` : '';

  return (
    <section>
      <div className="grid sm:grid-cols-2 gap-4 mb-5">
        <DeviceSelect label="A mostani készüléked" value={selectedA} onChange={(id) => { setDismissed(false); onSelectA(id); }} devices={devices} accent="text-amber-700" />
        <div className="relative">
          <DeviceSelect label="A leendő új készülék" value={selectedB} onChange={(id) => { setDismissed(false); onSelectB(id); }} devices={devices} accent="text-emerald-700" />
          <ArrowRight className="w-5 h-5 text-slate-400 absolute right-3 top-10 hidden sm:block pointer-events-none" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Mostani telefonod állapota
          </span>
          <div className="flex flex-wrap gap-1.5">
            {CURRENT_CONDITIONS.map((c) => (
              <button
                key={c.id}
                onClick={() => { setDismissed(false); setCurrentCondition(c.id); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  currentCondition === c.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            A kiszemelt telefon beszerzése
          </span>
          <div className="flex flex-wrap gap-1.5">
            {BUY_CONDITIONS.map((b) => (
              <button
                key={b.id}
                onClick={() => { setDismissed(false); setBuyCondition(b.id); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  buyCondition === b.id
                    ? 'bg-sky-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {(!advice || !oldD || !newD || dismissed) ? (
        <EmptyHint text={dismissed ? 'A tanácsot elvetted. Válassz új készüléket az újbóli elemzéshez.' : 'Válassz két különböző készüléket a csere-tanácshoz.'} />
      ) : (
        <div className={`rounded-2xl border p-6 shadow-sm ${
          advice.verdict === 'swap' ? 'bg-emerald-50/70 border-emerald-200' :
          advice.verdict === 'keep' ? 'bg-slate-50 border-slate-200' : 'bg-amber-50/70 border-amber-200'
        }`}>
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                advice.verdict === 'swap' ? 'bg-emerald-100' : advice.verdict === 'keep' ? 'bg-slate-200/80' : 'bg-amber-100'
              }`}>
                <Sparkles className={`w-5 h-5 ${
                  advice.verdict === 'swap' ? 'text-emerald-700' : advice.verdict === 'keep' ? 'text-slate-600' : 'text-amber-700'
                }`} />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-slate-900">{advice.headline}</h3>
                <p className="text-sm text-slate-600 mt-0.5">
                  {oldLabel} &rarr; {newLabel}
                </p>
              </div>
            </div>
            <button onClick={() => setDismissed(true)} className="text-slate-400 hover:text-slate-700 transition-colors" aria-label="Elvetés">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-5 pb-5 border-b border-slate-200/80">
            <div className="flex items-center gap-3">
              <DeviceImage device={oldD} size="sm" />
              <div className="text-xs">
                <div className="text-slate-500">Mostani</div>
                <div className="font-medium text-slate-900">{oldLabel}</div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
            <div className="flex items-center gap-3">
              <DeviceImage device={newD} size="sm" />
              <div className="text-xs">
                <div className="text-slate-500">Kiszemelt</div>
                <div className="font-medium text-slate-900">{newLabel}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4 mb-5 border-b border-slate-200/90 tabular-nums">
            <div>
              <div className="text-xs text-slate-500">Régi készülék várható eladása</div>
              <div className="text-base font-semibold text-slate-900 mt-0.5">{formatHuf(advice.oldResaleHuf)}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">
                Kiszemelt ára ({buyCondition === 'new' && !advice.targetIsUsedFallback ? 'új ár' : 'használt ár'})
              </div>
              <div className="text-base font-semibold text-slate-900 mt-0.5">{formatHuf(advice.targetPriceHuf)}</div>
              {advice.targetIsUsedFallback && (
                <div className="text-xs text-amber-700 mt-0.5">Újonnan már kifutott, használt árral számolva</div>
              )}
            </div>
            <div>
              <div className="text-xs text-slate-500">Valós ráfizetés</div>
              <div className={`text-base font-semibold mt-0.5 ${advice.netCostHuf <= 0 ? 'text-emerald-700' : 'text-slate-900'}`}>
                {advice.netCostHuf <= 0 ? '0 Ft (ráfordítás nélkül)' : formatHuf(advice.netCostHuf)}
              </div>
            </div>
          </div>

          <ul className="space-y-2.5">
            {advice.reasons.map((r, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-slate-700 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-sky-600" />
                {r}
              </li>
            ))}
          </ul>
          <div className="mt-5 pt-4 border-t border-slate-200/80 text-xs text-slate-500">
            A számítás a 2026-os magyarországi új és használt piaci árak, a szoftvertámogatás és az állapot szerinti beszámítás alapján készül.
          </div>
        </div>
      )}
    </section>
  );
}

function IdentifyTab({ devices, updates, query, onQueryChange, onUseInAdvice }: {
  devices: Device[]; updates: UpdateSupport[]; query: string; onQueryChange: (q: string) => void; onUseInAdvice: (id: string) => void;
}) {
  const setQuery = onQueryChange;
  const matches = findDeviceMatches(query, devices, 12);
  const recognizedBrand = findBrandMatch(query, devices);
  const best = matches.length > 0 && matches[0].score >= 60 ? matches[0].device : null;
  const others = matches.filter((m) => m.device.id !== best?.id).map((m) => m.device);
  const candidates = best ? rankSwapCandidates(best, devices, updates, 3) : [];
  const similar = best ? similarDevices(best, devices, 3) : [];

  const allBrands = useMemo(() => {
    const map = new Map<string, Device['brands']>();
    for (const d of devices) {
      if (!map.has(d.brands.id)) map.set(d.brands.id, d.brands);
    }
    return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
  }, [devices]);

  const brandFallbackDevices = useMemo(() => {
    if (!recognizedBrand || matches.length > 0) return [];
    return devices.filter((d) => d.brands.id === recognizedBrand.id);
  }, [recognizedBrand, matches.length, devices]);

  return (
    <section>
      <label className="block max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-sky-700">Milyen készüléket vagy márkát nézel?</span>
        <div className="relative mt-1.5">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pl. iPhone 15, Galaxy S24, Xiaomi 14, Huawei Pura 70, Honor 200, Motorola Edge 50..."
            className="w-full bg-white border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 rounded-xl pl-12 pr-10 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 shadow-sm"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
              aria-label="Keresés törlése"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </label>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {allBrands.map((b) => (
          <button
            key={b.id}
            onClick={() => setQuery(b.name)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 hover:border-sky-300 rounded-xl text-xs font-medium text-slate-700 hover:text-slate-900 transition-colors shadow-sm whitespace-nowrap shrink-0"
          >
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: b.color }} />
            {b.name}
          </button>
        ))}
      </div>

      {query.trim() === '' && (
        <div className="mt-6">
          <h3 className="font-semibold mb-3 text-slate-900">Kiemelt készülékek minden márkából</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {allBrands.map((brand) => {
              const flagship = devices.find((d) => d.brand_id === brand.id);
              if (!flagship) return null;
              return (
                <button
                  key={brand.id}
                  onClick={() => setQuery(`${flagship.brands.name} ${flagship.name}`)}
                  className="text-left bg-white rounded-2xl border border-slate-200 p-3.5 hover:border-sky-300 transition-colors shadow-sm flex items-center gap-3"
                >
                  <DeviceImage device={flagship} size="sm" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: brand.color }}>
                      {brand.name}
                    </div>
                    <div className="font-medium text-sm text-slate-900 truncate">{flagship.name}</div>
                    <div className="text-xs text-slate-500 tabular-nums mt-0.5">{formatHuf(flagship.used_price_huf)}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {query.trim() !== '' && matches.length === 0 && !recognizedBrand && (
        <div className="mt-6">
          <EmptyHint text="Nem találtam ilyen készüléket vagy márkát. Válassz a fenti márkák közül, vagy próbáld pl. „Samsung Galaxy A55”, „Xiaomi 14”, „Honor Magic6”." />
        </div>
      )}

      {query.trim() !== '' && recognizedBrand && matches.length === 0 && (
        <div className="mt-6 space-y-4">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <div className="font-semibold text-slate-900">Felismert márka: {recognizedBrand.name}</div>
            <p className="text-sm text-slate-600 mt-1">{recognizedBrand.description}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {brandFallbackDevices.map((d) => (
              <button
                key={d.id}
                onClick={() => setQuery(`${d.brands.name} ${d.name}`)}
                className="text-left bg-white rounded-2xl border border-slate-200 p-3.5 hover:border-sky-300 transition-colors shadow-sm flex items-center gap-3"
              >
                <DeviceImage device={d} size="sm" />
                <div className="min-w-0">
                  <div className="font-medium text-slate-900 truncate">{d.brands.name} {d.name}</div>
                  <div className="text-xs text-slate-500 tabular-nums mt-0.5">
                    Használt: {formatHuf(d.used_price_huf)} · {d.release_year}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {best && (
        <div className="mt-6 space-y-6">
          <div className="bg-white rounded-2xl border border-sky-200 p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-4">
                <DeviceImage device={best} size="lg" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: best.brands.color }} />
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Felismert márka: {best.brands.name}
                    </span>
                  </div>
                  <h2 className="font-bold text-xl text-slate-900 mt-0.5">
                    {best.brands.name} {best.name}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {getDeviceVisual(best).finishLabel} · {best.brands.description}
                  </p>
                </div>
              </div>
              <button
                onClick={() => onUseInAdvice(best.id)}
                className="flex items-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <GitCompareArrows className="w-4 h-4" />
                Csere elemzése
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm tabular-nums">
              <Info label="Új ár (2026)" value={formatNewPrice(best.new_price_huf)} />
              <Info label="Használt piaci ár" value={formatHuf(best.used_price_huf)} />
              <Info label="Megjelenés" value={String(best.release_year)} />
              <Info label="Memória / tárhely" value={`${best.ram_gb} GB / ${best.storage_gb} GB`} />
              <Info label="Akkumulátor" value={`${best.battery_mah} mAh`} />
              <Info label="Kijelző" value={best.display} />
              <Info label="Kamera" value={best.camera} />
              <Info label="Processzor" value={best.processor} />
              <Info label="Erősségek" value={best.strengths} wide />
              <Info label="Gyengeségek" value={best.weaknesses} wide />
            </div>
            {(() => {
              const u = updates.find((x) => x.device_id === best.id);
              if (!u) return null;
              const secLeft = u.security_updates_until - CURRENT_YEAR;
              return (
                <div className={`mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-sm font-medium ${
                  secLeft > 0 ? 'text-emerald-700' : 'text-red-700'
                }`}>
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  {secLeft > 0
                    ? `Biztonsági frissítés várhatóan ${u.security_updates_until}-ig, még kb. ${secLeft} év.`
                    : `A frissítések már lejártak (${u.security_updates_until}-ig jártak), a csere javasolt.`}
                </div>
              );
            })()}
          </div>

          {candidates.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3 text-slate-900">Milyenre érdemes cserélni?</h3>
              <div className="space-y-3">
                {candidates.map(({ device: d, advice }) => (
                  <div key={d.id} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-start gap-3.5">
                    <DeviceImage device={d} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <div className="font-medium text-slate-900 tabular-nums">
                          {d.brands.name} {d.name}
                          <span className="text-slate-500 font-normal text-sm">
                            {' '}· Új: {formatNewPrice(d.new_price_huf)} · Használt: {formatHuf(d.used_price_huf)} · {d.release_year}
                          </span>
                        </div>
                        <span className={`text-xs px-2.5 py-1 rounded-md font-medium ${
                          advice.verdict === 'swap'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : advice.verdict === 'keep'
                              ? 'bg-slate-100 text-slate-600 border border-slate-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {advice.verdict === 'swap' ? 'Javasolt csere' : advice.verdict === 'keep' ? 'Nem éri meg' : 'Megfontolható'}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600">{advice.headline}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {similar.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3 text-slate-900">Hasonló árfekvésű készülékek</h3>
              <div className="grid sm:grid-cols-3 gap-3">
                {similar.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setQuery(`${d.brands.name} ${d.name}`)}
                    className="text-left bg-white rounded-2xl border border-slate-200 p-3.5 hover:border-sky-300 transition-colors shadow-sm flex items-center gap-3"
                  >
                    <DeviceImage device={d} size="sm" />
                    <div className="min-w-0">
                      <div className="font-medium text-slate-900 truncate">{d.brands.name} {d.name}</div>
                      <div className="text-xs text-slate-500 mt-1 tabular-nums">
                        Használt: {formatHuf(d.used_price_huf)} · {d.release_year}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {others.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3 text-slate-900">Egyéb találatok</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {others.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setQuery(`${d.brands.name} ${d.name}`)}
                    className="flex items-center gap-3 p-2.5 bg-white border border-slate-200 rounded-xl text-left text-sm text-slate-700 hover:text-slate-900 hover:border-sky-300 transition-colors shadow-sm"
                  >
                    <DeviceImage device={d} size="sm" />
                    <div className="min-w-0">
                      <div className="font-medium text-slate-900 truncate">{d.brands.name} {d.name}</div>
                      <div className="text-xs text-slate-500 tabular-nums">{formatHuf(d.used_price_huf)} · {d.release_year}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function TipsTab({ tips }: { tips: Tip[] }) {
  const categories = ['all', 'exchange', 'buying', 'general'];
  const [cat, setCat] = useState('all');
  const filtered = cat === 'all' ? tips : tips.filter((t) => t.category === cat);

  return (
    <section>
      <div className="flex gap-2 mb-6 flex-wrap">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              cat === c
                ? 'bg-sky-600 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            {c === 'all' ? 'Mind' : CATEGORY_LABELS[c]}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {filtered.map((t) => (
          <article key={t.id} className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-sky-300 transition-colors shadow-sm">
            <div className="text-xs font-medium text-sky-700 mb-2">
              {CATEGORY_LABELS[t.category] ?? t.category}
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">{t.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{t.body}</p>
            <div className="mt-4 text-xs text-slate-500">{t.author}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

function EmptyHint({ text }: { text: string }) {
  return (
    <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-10 text-center text-slate-500">
      {text}
    </div>
  );
}
