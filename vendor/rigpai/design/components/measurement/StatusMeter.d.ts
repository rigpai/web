/** A proportional bar for three mutually exclusive outcomes. */
export interface StatusMeterProps {
  /** Items confirmed successful, excluding skipped items. */
  asserted: number;
  failed?: number;
  skipped?: number;
  label?: string;
  size?: 'sm' | 'md';
}

export declare function StatusMeter(props: StatusMeterProps): JSX.Element;
