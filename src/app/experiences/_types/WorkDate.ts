import { Temporal } from "temporal-polyfill";

export default interface WorkDate {
  start: Temporal.PlainYearMonth;
  end?: Temporal.PlainYearMonth;
}
