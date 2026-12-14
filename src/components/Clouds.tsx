import React from 'react';

const Clouds: React.FC = () => {
  return (
    <div className="hero-sky" aria-hidden="true">
      <div className="cloud-layer" data-parallax="0.35">
        <svg
          className="pixel-cloud pixel-cloud--far-1"
          viewBox="0 0 36 16"
          shapeRendering="crispEdges"
        >
          <rect x="10" y="2" width="12" height="4" fill="var(--cloud-far)" />
          <rect x="6" y="6" width="24" height="4" fill="var(--cloud-far)" />
          <rect x="2" y="10" width="32" height="4" fill="var(--cloud-far)" />
          <rect x="2" y="13" width="32" height="2" fill="var(--cloud-shade)" />
        </svg>

        <svg
          className="pixel-cloud pixel-cloud--far-2"
          viewBox="0 0 32 14"
          shapeRendering="crispEdges"
        >
          <rect x="9" y="2" width="11" height="3" fill="var(--cloud-far)" />
          <rect x="4" y="5" width="22" height="4" fill="var(--cloud-far)" />
          <rect x="2" y="9" width="28" height="3" fill="var(--cloud-far)" />
          <rect x="2" y="11" width="28" height="2" fill="var(--cloud-shade)" />
        </svg>
      </div>

      <div className="cloud-layer" data-parallax="0.65">
        <svg
          className="pixel-cloud pixel-cloud--mid-1"
          viewBox="0 0 44 16"
          shapeRendering="crispEdges"
        >
          <rect x="14" y="2" width="14" height="4" fill="var(--cloud-main)" />
          <rect x="8" y="6" width="28" height="4" fill="var(--cloud-main)" />
          <rect x="3" y="10" width="38" height="4" fill="var(--cloud-main)" />
          <rect x="3" y="13" width="38" height="2" fill="var(--cloud-shade)" />
        </svg>

        <svg
          className="pixel-cloud pixel-cloud--mid-2"
          viewBox="0 0 40 16"
          shapeRendering="crispEdges"
        >
          <rect x="12" y="2" width="12" height="4" fill="var(--cloud-main)" />
          <rect x="6" y="6" width="26" height="4" fill="var(--cloud-main)" />
          <rect x="2" y="10" width="36" height="4" fill="var(--cloud-main)" />
          <rect x="2" y="13" width="36" height="2" fill="var(--cloud-shade)" />
        </svg>
      </div>

      <div className="cloud-layer" data-parallax="1.0">
        <svg
          className="pixel-cloud pixel-cloud--near-1"
          viewBox="0 0 48 18"
          shapeRendering="crispEdges"
        >
          <rect x="15" y="2" width="16" height="4" fill="var(--cloud-main)" />
          <rect x="8" y="6" width="32" height="5" fill="var(--cloud-main)" />
          <rect x="2" y="11" width="44" height="5" fill="var(--cloud-main)" />
          <rect x="2" y="14" width="44" height="3" fill="var(--cloud-shade)" />
        </svg>

        <div className="sky-spark sky-spark--1" />
        <div className="sky-spark sky-spark--2" />
        <div className="sky-spark sky-spark--3" />
      </div>
    </div>
  );
};

export default Clouds;
