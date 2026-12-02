import { useRef, useState } from 'react';

/**
 * Portrait card: pixel avatar on the front, real photo on the back.
 * Flips on hover (desktop) or tap (touch) and tilts toward the pointer.
 */
export default function PortraitFlip({ photo, avatar, name }) {
  const [flipped, setFlipped] = useState(false);
  const tiltRef = useRef(null);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tiltRef.current.style.transform = `rotateX(${-y * 10}deg) rotateY(${x * 12}deg)`;
  };
  const onLeave = () => { tiltRef.current.style.transform = ''; setFlipped(false); };

  return (
    <div
      className="portrait"
      onPointerMove={onMove}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setFlipped(true)}
      onPointerLeave={onLeave}
      onClick={() => setFlipped((v) => !v)}
      data-cursor={flipped ? 'HELLO' : 'FLIP'}
    >
      <div ref={tiltRef} className="portrait-tilt">
        <div className={`portrait-flip ${flipped ? 'is-flipped' : ''}`}>
          <div className="portrait-face portrait-front">
            <img src={avatar} alt={`Pixel-art avatar of ${name}`} className="pixelated" draggable="false" />
            <span className="portrait-tag">hover · tap</span>
          </div>
          <div className="portrait-face portrait-back">
            <img src={photo} alt={`Portrait of ${name}`} loading="lazy" draggable="false" />
          </div>
        </div>
      </div>
      <span className="portrait-corner tl" /><span className="portrait-corner tr" />
      <span className="portrait-corner bl" /><span className="portrait-corner br" />
    </div>
  );
}
