export const yen = (n: number) => `¥${String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ",")}`;
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const emailHint = "Enter an email address such as name@example.com";
