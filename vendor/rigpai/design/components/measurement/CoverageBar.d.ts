/** Coverage as a share of the items measured. */
export interface CoverageBarProps {
  covered: number;
  uncovered: number;
  /** Items outside the measurement. Shown in the bar and excluded from the percentage. */
  unmeasured?: number;
  /** Names describing the scope of the measurement. Use an empty list for an unspecified scope. */
  features: string[];
  label?: string;
}

export declare function CoverageBar(props: CoverageBarProps): JSX.Element;
