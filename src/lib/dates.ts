// Post dates are calendar days ("2024-07-05"). Formatting in UTC keeps the
// day the same on the server, in every visitor's time zone and in OG images.
function utcFormat(options: Intl.DateTimeFormatOptions) {
  const format = new Intl.DateTimeFormat('en-US', {
    ...options,
    timeZone: 'UTC',
  });
  return (date: string) => format.format(new Date(date));
}

export const formatMonthYear = utcFormat({ month: 'short', year: 'numeric' });
export const formatMonthDay = utcFormat({ month: 'short', day: 'numeric' });
export const formatLongDate = utcFormat({ dateStyle: 'long' });
