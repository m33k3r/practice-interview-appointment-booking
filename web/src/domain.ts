export type Booking = {
  id: number;
  room: string;
  day: string;
  start_minute: number;
};
export const time = (n: number) =>
  Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
