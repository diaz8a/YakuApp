import { useEffect, useState } from 'react';

export default function WaterWaveBorders() {
  // Generate random droplet parameters for realistic drifting along page borders
  const droplets = [
    { id: 1, left: '2%', size: 14, delay: '0s', duration: '6s' },
    { id: 2, left: '4%', size: 9, delay: '2s', duration: '7.5s' },
    { id: 3, left: '6%', size: 16, delay: '4s', duration: '8s' },
    { id: 4, left: '94%', size: 12, delay: '1s', duration: '6.5s' },
    { id: 5, left: '96%', size: 18, delay: '3.5s', duration: '7s' },
    { id: 6, left: '98%', size: 10, delay: '5s', duration: '8.5s' },
    { id: 7, left: '1.5%', size: 8, delay: '1.5s', duration: '9s' },
    { id: 8, left: '95.5%', size: 15, delay: '2.5s', duration: '6.8s' },
  ];

  return (
    <div className="water-wave-borders-container" aria-hidden="true">
      {/* Left Border Subtle Wave Strip */}
      <div className="edge-wave-strip edge-left">
        <div className="edge-ripple ripple-1"></div>
        <div className="edge-ripple ripple-2"></div>
      </div>

      {/* Right Border Subtle Wave Strip */}
      <div className="edge-wave-strip edge-right">
        <div className="edge-ripple ripple-1"></div>
        <div className="edge-ripple ripple-2"></div>
      </div>

      {/* Floating Realistic Water Droplets along borders */}
      <div className="floating-droplets-layer">
        {droplets.map((d) => (
          <div
            key={d.id}
            className="realistic-droplet"
            style={{
              left: d.left,
              width: `${d.size}px`,
              height: `${d.size * 1.15}px`,
              animationDelay: d.delay,
              animationDuration: d.duration,
            }}
          >
            <div className="droplet-specular"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
