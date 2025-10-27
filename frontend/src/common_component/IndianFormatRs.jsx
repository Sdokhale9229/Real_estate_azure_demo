export const IndianFormatRs = (num) => {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Math.floor(num));
};
