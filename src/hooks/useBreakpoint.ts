import { useEffect, useState } from 'react';

type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export const useBreakpoint = () => {
  const [breakpoint, setBreakpoint] = useState<string>('xs');

  useEffect(() => {
    const getResolution = () => {
      const width = window.innerWidth;
      const breakpoints: Record<Breakpoint, number> = {
        xs: 0,
        sm: 780,
        md: 810,
        lg: 1366,
        xl: 1536,
      };
      const keys = Object.keys(breakpoints) as Breakpoint[];

      keys.forEach((key, i) => {
        if (width > breakpoints[key]) {
          setBreakpoint(keys[i + 1] ?? key);
        }
      });
    };

    getResolution();
    window.addEventListener('resize', getResolution);
    return () => window.removeEventListener('resize', getResolution);
  }, []);

  return breakpoint;
};
