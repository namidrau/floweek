export const getEnergyColor = (energy: number): string => {
  if (energy <= 3) return 'bg-blue-200';
  if (energy <= 6) return 'bg-emerald-200';
  return 'bg-amber-200';
};

export const getEnergyEmoji = (energy: number): string => {
  if (energy <= 3) return '😌';
  if (energy <= 6) return '🙂';
  return '😊';
};
