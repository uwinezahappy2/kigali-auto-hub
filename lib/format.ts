const nf = new Intl.NumberFormat("en-US");

export const formatRWF = (n: number) => `RWF ${nf.format(n)}`;
export const formatKm = (n: number) => `${nf.format(n)} km`;
