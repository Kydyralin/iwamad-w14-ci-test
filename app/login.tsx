import { FirebaseError } from 'firebase/app';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { authErrorMessage, signIn, signUp } from '../src/lib/auth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(action: typeof signIn) {
    setError('');
    setBusy(true);
    try {
      await action(email, password);
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/account');
      }
    } catch (e) {
      setError(authErrorMessage(e instanceof FirebaseError ? e.code : ''));
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        style={styles.input}
      />
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        secureTextEntry
        autoComplete="password"
        style={styles.input}
      />
      {error !== '' && <Text style={styles.error}>{error}</Text>}
      <Pressable
        onPress={() => submit(signIn)}
        disabled={busy}
        style={[styles.button, busy && styles.disabled]}
      >
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>
      <Pressable
        onPress={() => submit(signUp)}
        disabled={busy}
        style={[styles.button, styles.secondary, busy && styles.disabled]}
      >
        <Text style={styles.secondaryText}>Create account</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12, backgroundColor: '#F4F7F9' },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#CADCE8',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
  },
  error: { fontSize: 14, color: '#B91C1C' },
  button: {
    minHeight: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1C7293',
  },
  secondary: { backgroundColor: '#FFFFFF', borderWidth: 2, borderColor: '#1C7293' },
  disabled: { opacity: 0.4 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  secondaryText: { color: '#1C7293', fontSize: 16, fontWeight: '600' },
});
