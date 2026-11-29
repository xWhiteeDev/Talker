import {useLayoutEffect, useRef, useState} from 'react';
import {Icons, type IconName} from './index';
import type {TIconAlign} from './types';


interface IconProps {
  name: IconName;
  className?: string;
  width?: string;
  height?: string;
  aspectRatio?: string;
  onClick?(name: string): void;
  onHover?(name: string): void;
  backgroundColor?: string;
  padding?: string;
  borderRadius?: string;
  iconAlign?: TIconAlign;
  color?: string;
  hoverable?: boolean;
}

interface ProcessedSVG {
  name: IconName;
  html: string;
}

const queryElements: string[] = ['path', 'svg', 'g'];

export function Icon({
  name, className, width, height, aspectRatio,
  onHover, onClick, backgroundColor, padding, borderRadius, color, iconAlign, hoverable
}: IconProps) {
  const rawSVG: string = Icons[name];
  const svgRef = useRef<HTMLSpanElement | null>(null);
  const [processed, setProcessed] = useState<ProcessedSVG | null>(null);

  const html = processed?.name === name ? processed.html : rawSVG;

  useLayoutEffect(() => {
    const svgElement = svgRef.current?.querySelector('svg');
    if (!svgElement) return;
    const box = svgElement.getBBox();

    if (!svgElement.hasAttribute('viewBox')) {
      svgElement.setAttribute('viewBox', `${box.x} ${box.y} ${box.width} ${box.height}`);
    }
    svgElement.setAttribute('width', `${width ?? box.width}`);
    svgElement.setAttribute('height', `${height ?? box.height}`);
    if (color) {
      for (const element of queryElements) {
        const colorSelectors = svgElement.querySelectorAll(element);
        for (const colorSelector of colorSelectors) {
          if (!colorSelector) continue;
          if (colorSelector.hasAttribute('fill')) {
            colorSelector.setAttribute('fill', color);
          }
          if (colorSelector.hasAttribute('stroke')) {
            colorSelector.setAttribute('stroke', color);
          }
          if (colorSelector.hasAttribute('color')) {
            colorSelector.setAttribute('color', color);
          }
        }

      }

    }

    setProcessed({name, html: svgElement.outerHTML});
  }, [name, width, height, color]);

  return (
    <span
      ref={svgRef}
      className={className}
      onMouseEnter={() => onHover?.(name)}
      onClick={() => onClick?.(name)}
      style={{display: 'flex', alignItems: iconAlign, aspectRatio, cursor: hoverable ? 'pointer' : 'inherit', backgroundColor, borderRadius, padding}}
      dangerouslySetInnerHTML={{__html: html}}
    />
  );
}