import React from 'react';
import { useLanguage } from '../contexts/useLanguage';

const PixelArt: React.FC = () => {
  const { t } = useLanguage();
  return (
    <svg
      className="diorama-svg"
      viewBox="0 0 160 112"
      role="img"
      aria-label={t.pixelArtLabel}
      shapeRendering="crispEdges"
    >
      <rect x="0" y="76" width="160" height="16" fill="var(--horizon-far)" />
      <rect x="8" y="64" width="36" height="12" fill="var(--horizon-mid)" />
      <rect x="16" y="58" width="20" height="6" fill="var(--horizon-mid)" />
      <rect x="116" y="68" width="34" height="8" fill="var(--horizon-mid)" />
      <rect x="24" y="42" width="6" height="16" fill="var(--surface)" />
      <rect x="24" y="42" width="6" height="3" fill="var(--accent)" />
      <rect x="25" y="38" width="4" height="4" fill="var(--gold)" className="beacon-pulse" />

      <rect x="122" y="16" width="16" height="16" fill="var(--gold)" />
      <rect x="124" y="14" width="12" height="2" fill="var(--gold)" />
      <rect x="124" y="32" width="12" height="2" fill="var(--gold)" />

      <rect x="0" y="92" width="160" height="20" fill="var(--turf)" />
      <rect x="0" y="92" width="160" height="3" fill="var(--turf-dark)" />
      <rect x="18" y="99" width="12" height="3" fill="var(--turf-dark)" />
      <rect x="128" y="102" width="14" height="3" fill="var(--turf-dark)" />

      <rect x="52" y="16" width="56" height="82" fill="var(--border-strong)" />
      <rect x="55" y="19" width="50" height="76" fill="var(--surface)" />
      <rect x="58" y="23" width="44" height="64" fill="var(--surface-muted)" />
      <rect x="58" y="23" width="44" height="8" fill="var(--teal)" />
      <rect x="61" y="26" width="14" height="2" fill="var(--teal-fg)" />
      <rect x="92" y="26" width="7" height="2" fill="var(--gold)" />

      <rect x="62" y="35" width="36" height="16" fill="var(--surface)" />
      <rect x="62" y="35" width="4" height="16" fill="var(--accent)" />
      <rect x="69" y="39" width="20" height="3" fill="var(--ink)" />
      <rect x="69" y="45" width="14" height="2" fill="var(--ink-muted)" />

      <rect x="62" y="55" width="36" height="14" fill="var(--surface)" />
      <rect x="62" y="55" width="4" height="14" fill="var(--teal)" />
      <rect x="69" y="59" width="22" height="3" fill="var(--ink)" />
      <rect x="69" y="64" width="16" height="2" fill="var(--ink-muted)" />

      <rect x="62" y="73" width="36" height="10" fill="var(--accent)" />
      <rect x="72" y="77" width="16" height="2" fill="var(--accent-fg)" />

      <rect x="40" y="32" width="4" height="4" fill="var(--accent)" className="spark-float" />
      <rect x="114" y="44" width="4" height="4" fill="var(--teal)" className="spark-float" />
    </svg>
  );
};

export default PixelArt;
