import { parseISO, format } from "date-fns";
import { useEffect, useState } from "react";


export default function DateComponent({ dateString }) {
  const [date, setDate] = useState(dateString ? parseISO(dateString) : null);
  useEffect(() => {
    if (!date) {
      setDate(new Date());
    }
  }, [date]);
  return date && <time dateTime={date}>{format(date, "LLLL d, yyyy")}</time>;
}
