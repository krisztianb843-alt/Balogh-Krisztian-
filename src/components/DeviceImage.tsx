import { useEffect, useState } from 'react';
import { Smartphone } from 'lucide-react';
import type { Device } from '../lib/supabase';
import { getDeviceVisual } from '../lib/deviceVisual';

interface DeviceImageProps {
  device: Device;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function DeviceImage({ device, size = 'md', className = '' }: DeviceImageProps) {
  const [failed, setFailed] = useState(false);
  const spec = getDeviceVisual(device);

  useEffect(() => {
    setFailed(false);
  }, [spec.photoSrc]);

  const dims =
    size === 'sm'
      ? 'w-14 h-14'
      : size === 'md'
        ? 'w-24 h-24'
        : 'w-32 h-32 sm:w-40 sm:h-40';

  if (failed) {
    return (
      <div
        className={`relative rounded-xl bg-slate-100 border border-slate-200 flex flex-col items-center justify-center gap-1 text-slate-500 shrink-0 ${dims} ${className}`}
        title={`${device.brands.name} ${device.name}`}
      >
        <Smartphone className="w-6 h-6" style={{ color: device.brands.color }} />
        {size !== 'sm' && (
          <span className="text-[11px] font-medium px-2 text-center truncate max-w-full">
            {device.brands.name}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-xl bg-white border border-slate-200 overflow-hidden shrink-0 ${dims} ${className}`}
      title={`${device.brands.name} ${device.name} — ${spec.finishLabel}`}
    >
      <img
        src={spec.photoSrc}
        alt={`${device.brands.name} ${device.name}`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
