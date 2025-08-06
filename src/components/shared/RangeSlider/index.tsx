// libraries
import {
  type ChangeEvent,
  type FC, useEffect, useRef, useState,
} from 'react';

type RangeSliderProps = {
  minValue: number;
  maxValue: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
  minValueText: string;
  maxValueText: string;
  title: string;
  valueText: string;
  className?: string;
};

const RangeSlider: FC<RangeSliderProps> = ({
  minValue,
  maxValue,
  step,
  value,
  onChange,
  minValueText,
  maxValueText,
  title,
  valueText,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [thumbPosition, setThumbPosition] = useState<number>(0);

  useEffect(() => {
    if (ref.current) {
      const percent = ((value - minValue) / (maxValue - minValue)) * 100;

      setThumbPosition(percent);
    }
  }, [
    value,
    minValue,
    maxValue,
  ]);

  return (
    <div className={`range-slider ${className}`}>
      <div className="range-slider-caption">
        <h6 className="range-slider-title">
          {title}
        </h6>
        <span className="range-slider-value">
          {valueText}
        </span>
      </div>
      <div ref={ref} className="range-slider-track">
        <input
          className="range-slider-input"
          max={maxValue}
          min={minValue}
          onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(Number(e.target.value))}
          step={step}
          type="range"
          value={value}
        />
        <div
          className="range-slider-thumb"
          style={{ left: `${thumbPosition}%` }}
        />
      </div>
      <div className="range-slider-labels">
        <span className="range-slider-label">
          {minValueText}
        </span>
        <span className="range-slider-label">
          {maxValueText}
        </span>
      </div>
    </div>
  );
};

export default RangeSlider;
