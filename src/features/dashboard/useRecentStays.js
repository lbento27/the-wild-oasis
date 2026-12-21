import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { getStaysAfterDate } from "../../services/apiBookings";

import { subDays } from "date-fns";

export function useRecentStays() {
  const [searchParams] = useSearchParams();

  const numDays = !searchParams.get("last")
    ? 7
    : Number(searchParams.get("last"));

  //to pass to the API to get bookings created in the last `numDays` days, we need to calculate the date `numDays` ago in ISO format
  //this subDays function calculates the date `numDays` ago from today, it takes two arguments: the current date and the number of days to subtract
  const queryDate = subDays(new Date(), numDays).toISOString();

  const { isLoading, data: stays } = useQuery({
    queryFn: () => getStaysAfterDate(queryDate),
    queryKey: ["stays", `last-${numDays}`],
  });

  //calculate only the confirmed stays
  const confirmedStays = stays?.filter(
    (stay) => stay.status === "checked-in" || stay.status === "checked-out",
  );

  return {
    isLoading,
    stays,
    confirmedStays,
    numDays,
  };
}
