import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [minutesLeft, setMinutesLeft] = useState<number | null>(null);

  useEffect(() => {
    if (!user) {
      return;
    }
    user.getIdToken().then((token) => {
      const payload = decodeTokenPayload(token);
      setMinutesLeft(Math.round((payload.exp * 1000 - Date.now()) / 60000));
    });
  }, [user]);

  if (status === 'loading') {
    return <Text style={styles.muted}>Checking sign-in</Text>;
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signed in as {user.email}</Text>
      {minutesLeft !== null && <Text style={styles.body}>Token expires in {minutesLeft} min</Text>}
      <Pressable onPress={() => signOutUser()} style={styles.button}>
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12, backgroundColor: '#F4F7F9' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#0B3D5C' },
  body: { fontSize: 16, color: '#1F2937' },
  muted: { padding: 24, fontSize: 14, color: '#667085' },
  button: {
    minHeight: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1C7293',
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
