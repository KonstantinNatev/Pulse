import { useEffect, useState } from 'react';

type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export const useBreakpoint = () => {
  // This function calculate the current breakpoint by the current width
  const getBreakpoint = (width: number): string => {
    const breakpoints: Record<Breakpoint, number> = {
      xs: 0,
      sm: 780,
      md: 810,
      lg: 1366,
      xl: 1536,
    };

    let current = 'xs';
    Object.keys(breakpoints).forEach((key) => {
      if (width >= breakpoints[key as Breakpoint]) {
        current = key;
      }
    });
    return current;
  };

  const [breakpoint, setBreakpoint] = useState<string>(() => getBreakpoint(window.innerWidth));

  useEffect(() => {
    const handleResize = () => {
      setBreakpoint(getBreakpoint(window.innerWidth));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return breakpoint;
};
