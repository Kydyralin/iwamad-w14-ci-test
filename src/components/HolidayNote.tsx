import { StyleSheet, Text } from 'react-native';
import { useHolidays } from '../hooks/useHolidays';

type HolidayNoteProps = {
  date: string;
};

export function HolidayNote({ date }: HolidayNoteProps) {
  const year = Number(date.slice(0, 4));
  const { data, isPending, isError } = useHolidays(year);

  if (isPending) {
    return <Text style={styles.muted}>Checking holidays</Text>;
  }

  if (isError) {
    return <Text style={styles.muted}>Holidays unavailable</Text>;
  }

  const holiday = data.find((h) => h.date === date);

  if (!holiday) {
    return <Text style={styles.muted}>Not a public holiday</Text>;
  }

  return <Text style={styles.holiday}>Public holiday: {holiday.name}</Text>;
}

const styles = StyleSheet.create({
  muted: { fontSize: 16, color: '#667085' },
  holiday: { fontSize: 16, fontWeight: '600', color: '#B85C00' },
});
