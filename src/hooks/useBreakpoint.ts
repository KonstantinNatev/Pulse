import { useEffect, useState } from 'react';

type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export const useBreakpoint = () => {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>('xs');

  useEffect(() => {
    const xs = window.matchMedia('(max-width: 599px)');
    const sm = window.matchMedia('(min-width: 600px) and (max-width: 809px)');
    const md = window.matchMedia('(min-width: 810px) and (max-width: 1365px)');
    const lg = window.matchMedia('(min-width: 1366px) and (max-width: 1535px)');
    const xl = window.matchMedia('(min-width: 1536px)');

    const updateBreakpoint = () => {
      if (xs.matches) return setBreakpoint('xs');
      if (sm.matches) return setBreakpoint('sm');
      if (md.matches) return setBreakpoint('md');
      if (lg.matches) return setBreakpoint('lg');
      if (xl.matches) return setBreakpoint('xl');
    };

    updateBreakpoint();

    const mediaQueries = [xs, sm, md, lg, xl];
    mediaQueries.forEach((mq) => mq.addEventListener('change', updateBreakpoint));

    return () => {
      mediaQueries.forEach((mq) => mq.removeEventListener('change', updateBreakpoint));
    };
  }, []);

  return breakpoint;
};
