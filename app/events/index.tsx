import { useState } from 'react';
import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { EventRow } from '../../src/components/EventRow';
import { LoadError, Loading } from '../../src/components/LoadState';
import { useEvents } from '../../src/hooks/useEvents';
import { useSavedIds } from '../../src/hooks/useSavedIds';

// Outside the component: one function for the app's lifetime.
function openEvent(id: number) {
  router.push(`/events/${id}`);
}

export default function EventsScreen() {
  const [query, setQuery] = useState('');
  const { savedIds, toggleSaved } = useSavedIds();
  const { data, isPending, isError, error, refetch, isRefetching } = useEvents();

  if (isPending) {
    return <Loading />;
  }

  if (isError) {
    return <LoadError message={error.message} onRetry={() => refetch()} />;
  }

  const shown = data.filter((e) =>
    e.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search events"
        autoCapitalize="none"
        returnKeyType="search"
        style={styles.search}
      />
      <Text style={styles.hint}>Swipe or long-press an event to save it. Saved: {savedIds.length}</Text>
      <FlatList
        data={shown}
        keyExtractor={(e) => String(e.id)}
        renderItem={({ item }) => (
          <EventRow
            event={item}
            saved={savedIds.includes(item.id)}
            onOpen={openEvent}
            onToggleSaved={toggleSaved}
          />
        )}
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        ItemSeparatorComponent={() => <View style={styles.gap} />}
        ListEmptyComponent={<Text style={styles.empty}>No events match</Text>}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F7F9' },
  search: {
    minHeight: 44,
    margin: 16,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#667085',
    backgroundColor: '#FFFFFF',
    fontSize: 16,
  },
  hint: { marginHorizontal: 16, marginBottom: 8, color: '#667085' },
  list: { padding: 16, paddingTop: 0 },
  gap: { height: 12 },
  empty: { textAlign: 'center', marginTop: 32, fontSize: 16, color: '#667085' },
});
