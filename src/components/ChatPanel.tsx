import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';

type ChatPanelProps = {
  eventId: number;
  eventTitle: string;
};

export function ChatPanel({ eventId, eventTitle }: ChatPanelProps) {
  const { messages, status } = useChat(eventId, eventTitle);
  const { user } = useAuth();
  const [draft, setDraft] = useState('');
  const text = draft.trim();

  useEffect(() => {
    askNotificationPermission();
  }, []);

  function handleSend() {
    if (text === '') {
      return;
    }
    sendMessage(eventId, text);
    setDraft('');
  }

  return (
    <View style={styles.panel}>
      <Text style={styles.heading}>Live chat</Text>
      {user ? (
        <View style={styles.row}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Write a message"
            maxLength={200}
            style={styles.input}
          />
          <Pressable
            onPress={handleSend}
            disabled={text === ''}
            style={[styles.send, text === '' && styles.disabled]}
          >
            <Text style={styles.sendText}>Send</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable onPress={() => router.push('/login')} style={styles.send}>
          <Text style={styles.sendText}>Sign in to chat</Text>
        </Pressable>
      )}
      {status === 'connecting' && <Text style={styles.muted}>Connecting</Text>}
      {status === 'error' && <Text style={styles.muted}>Chat unavailable</Text>}
      {status === 'live' && messages.length === 0 && (
        <Text style={styles.muted}>No messages yet</Text>
      )}
      {[...messages].reverse().map((m) => (
        <Text key={m.id} style={styles.message}>
          {m.author}: {m.text}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { marginTop: 16, gap: 8 },
  heading: { fontSize: 18, fontWeight: 'bold', color: '#0B3D5C' },
  row: { flexDirection: 'row', gap: 8 },
  input: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#CADCE8',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  send: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#1C7293',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.4 },
  sendText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  muted: { fontSize: 14, color: '#667085' },
  message: { fontSize: 16, color: '#1F2937' },
});
