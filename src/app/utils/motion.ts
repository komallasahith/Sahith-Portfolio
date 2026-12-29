export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const onReducedMotionChange = (callback: (reduced: boolean) => void) => {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  const handler = () => callback(query.matches);
  query.addEventListener('change', handler);
  return () => query.removeEventListener('change', handler);
};
