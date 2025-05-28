// Helper function to calculate durationInWeeks from dates
export const calculateDurationInWeeks = (
  startDate: string | Date,
  endDate: string | Date,
): number => {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;

  const diffInMs = end.getTime() - start.getTime();
  const diffInWeeks = diffInMs / (1000 * 60 * 60 * 24 * 7);

  return Math.ceil(diffInWeeks);
};
