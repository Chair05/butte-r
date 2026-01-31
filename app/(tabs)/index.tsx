import React, { useState } from 'react';
import { Alert, Pressable, SafeAreaView, StyleSheet, TextInput, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [inputText, setInputText] = useState('');

  const handlePress = () => Alert.alert('Press!', `You typed: ${inputText}`);
  const handlePressIn = () => Alert.alert('Press In!', 'Button pressed down!');
  const handlePressOut = () => Alert.alert('Press Out!', 'Button released!');
  const handleLongPress = () => Alert.alert('Long Press!', 'You held the button!');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.buttonContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type something..."
          placeholderTextColor="#ccc"
          value={inputText}
          onChangeText={setInputText}
        />

        <Pressable style={styles.pressable} onPress={handlePress}>
          <ThemedText type="subtitle">Press Me</ThemedText>
        </Pressable>

        <Pressable style={styles.pressable} onPressIn={handlePressIn}>
          <ThemedText type="subtitle">Press In</ThemedText>
        </Pressable>

        <Pressable style={styles.pressable} onPressOut={handlePressOut}>
          <ThemedText type="subtitle">Press Out</ThemedText>
        </Pressable>

        <Pressable style={styles.pressable} onLongPress={handleLongPress}>
          <ThemedText type="subtitle">Long Press</ThemedText>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black', padding: 15 },
  buttonContainer: { gap: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
    fontSize: 14,
    color: 'white',
    backgroundColor: '#222',
  },
  pressable: {
    backgroundColor: '#c7e70ed0',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 6,
  },
});
