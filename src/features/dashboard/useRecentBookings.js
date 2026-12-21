import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { getBookingsAfterDate } from "../../services/apiBookings";

import { subDays } from "date-fns";

export function useRecentBookings() {
  const [searchParams] = useSearchParams();

  const numDays = !searchParams.get("last")
    ? 7
    : Number(searchParams.get("last"));

  //to pass to the API to get bookings created in the last `numDays` days, we need to calculate the date `numDays` ago in ISO format
  //this subDays function calculates the date `numDays` ago from today, it takes two arguments: the current date and the number of days to subtract
  const queryDate = subDays(new Date(), numDays).toISOString();

  const { isLoading, data: bookings } = useQuery({
    queryFn: () => getBookingsAfterDate(queryDate),
    queryKey: ["bookings", `last-${numDays}`],
  });

  return {
    isLoading,
    bookings,
  };
}
