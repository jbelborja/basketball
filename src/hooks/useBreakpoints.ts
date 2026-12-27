import { useWindowDimensions } from 'react-native';

export interface Breakpoints {
  width: number;
  isSm: boolean;
  isMd: boolean;
  isLg: boolean;
}

/**
 * Returns responsive breakpoint flags matching Tailwind's default sm/md/lg thresholds.
 */
export function useBreakpoints(): Breakpoints {
  const { width } = useWindowDimensions();
  return {
    width,
    isSm: width >= 640,
    isMd: width >= 768,
    isLg: width >= 1024,
  };
}
