import React, { useId, useLayoutEffect, useRef, useState } from "react";
import "./Popover.css";

// Верхний контур указателя из Popover в Figma.
function outline(height, edge) {
  const x = edge.endsWith("(left)") ? 54 : edge.endsWith("(right)") ? 76 : 65;
  const arrow = edge === "None" ? "" :
    `L${x - 18} 14 C${x - 14.239} 14 ${x - 9.1604} 13.5354 ${x - 7} 10.1485
     C${x - 5.1349} 7.22448 ${x - 4.6088} 5.41327 ${x - 3} 2.22758
     C${x - 1.5} -.74253 ${x + 1.5} -.742522 ${x + 3} 2.22758
     C${x + 4.6088} 5.41326 ${x + 5.1348} 7.22447 ${x + 7} 10.1485
     C${x + 9.1604} 13.5354 ${x + 14.239} 14 ${x + 18} 14`;
  return `M26 14 ${arrow} H104 a26 26 0 0 1 26 26 v${height - 52}
    a26 26 0 0 1 -26 26 H26 a26 26 0 0 1 -26 -26 V40 a26 26 0 0 1 26 -26 Z`;
}

export function Popover({ children, edge = "Top (center)", ...props }) {
  const shadow = useId();
  const ref = useRef(null);
  const [height, setHeight] = useState(52);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => setHeight(ref.current.offsetHeight));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const path = outline(height, edge).replace(/\s+/g, " ");
  const bottom = edge.startsWith("Bottom");
  return (
    <div {...props} className="ui-popover" ref={ref}>
      <div className="ui-popover-shape" data-bottom={bottom} aria-hidden="true">
        <div className="ui-popover-glass" style={{ clipPath: `path("${path}")` }}>
          <svg width="130" height={height + 14}>
            <path d={path} fill="none" stroke="var(--popover-border)" strokeWidth="2" />
          </svg>
        </div>
        <svg className="ui-popover-shadow" width="230" height={height + 114}
          viewBox={`-50 -50 230 ${height + 114}`}>
          <filter id={shadow} filterUnits="userSpaceOnUse" x="-50" y="-50"
            width="230" height={height + 114} colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceAlpha" result="silhouette" type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 127 0" />
            <feOffset dy={bottom ? -4 : 4} />
            <feGaussianBlur stdDeviation="15" />
            <feComposite in2="silhouette" operator="out" />
          </filter>
          <path d={path} filter={`url(#${shadow})`} opacity=".15" />
        </svg>
      </div>
      {children}
    </div>
  );
}
