import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ChatPanel } from '../../src/components/ChatPanel';
import { HolidayNote } from '../../src/components/HolidayNote';
import { LoadError, Loading } from '../../src/components/LoadState';
import { useEvents } from '../../src/hooks/useEvents';

export default function EventScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isPending, isError, error, refetch } = useEvents();

  if (isPending) {
    return <Loading />;
  }

  if (isError) {
    return <LoadError message={error.message} onRetry={() => refetch()} />;
  }

  const event = data.find((e) => e.id === Number(id));

  if (!event) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ title: 'Not found' }} />
        <Text style={styles.title}>Event not found</Text>
        <Text style={styles.body}>No event with id {id}.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Stack.Screen options={{ title: event.title }} />
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.body}>{event.date}</Text>
      <HolidayNote date={event.date} />
      <Text style={styles.body}>{event.place}</Text>
      <Text style={styles.body}>Seats: {event.seats}</Text>
      <ChatPanel eventId={event.id} eventTitle={event.title} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 8 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#0B3D5C' },
  body: { fontSize: 16, color: '#1F2937' },
});
