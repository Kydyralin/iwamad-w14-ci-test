import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

export function Loading() {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#1C7293" />
      <Text style={styles.text}>Loading events</Text>
    </View>
  );
}

type LoadErrorProps = {
  message: string;
  onRetry: () => void;
};

export function LoadError({ message, onRetry }: LoadErrorProps) {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Could not load events</Text>
      <Text style={styles.text}>{message}</Text>
      <Pressable
        onPress={onRetry}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={styles.buttonText}>Try again</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#0B3D5C' },
  text: { fontSize: 16, color: '#667085' },
  button: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#1C7293',
  },
  buttonPressed: { backgroundColor: '#0B3D5C' },
  buttonText: { fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
});
