import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

export default function HomeScreen() {
  const [inputText, setInputText] = useState('');

  const handlePress = () => Alert.alert('Press!', `You typed: ${inputText}`);
  const handlePressIn = () => Alert.alert('Press In!', 'Button pressed down!');
  const handlePressOut = () => Alert.alert('Press Out!', 'Button released!');
  const handleLongPress = () => Alert.alert('Long Press!', 'You held the button!');

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#000', dark: '#000' }}
      headerImage={
        <Image
          source={require('@/assets/images/supra.png')} // MK4 Supra
          style={styles.supraImage}
        />
      }
    >
      <SafeAreaView style={{ flex: 1, backgroundColor: 'black' }}>
        <View style={{ flex: 1, padding: 15 }}>
          {/* Buttons + Input at the top */}
          <ThemedView style={[styles.stepContainer, { backgroundColor: 'transparent' }]}>
            <ThemedText type="subtitle" style={{ fontSize: 16 }}>
              Interactive Demo
            </ThemedText>

            <TextInput
              style={[styles.input, { color: 'white', backgroundColor: '#222' }]}
              placeholder="Type something..."
              placeholderTextColor="#ccc"
              value={inputText}
              onChangeText={setInputText}
            />

            <Pressable style={styles.pressable} onPress={handlePress}>
              <ThemedText type="subtitle" style={{ fontSize: 14 }}>
                Press Me
              </ThemedText>
            </Pressable>

            <Pressable style={styles.pressable} onPressIn={handlePressIn}>
              <ThemedText type="subtitle" style={{ fontSize: 14 }}>
                Press In
              </ThemedText>
            </Pressable>

            <Pressable style={styles.pressable} onPressOut={handlePressOut}>
              <ThemedText type="subtitle" style={{ fontSize: 14 }}>
                Press Out
              </ThemedText>
            </Pressable>

            <Pressable style={styles.pressable} onLongPress={handleLongPress}>
              <ThemedText type="subtitle" style={{ fontSize: 14 }}>
                Long Press
              </ThemedText>
            </Pressable>
          </ThemedView>

          {/* Scrollable text box below */}
          <View style={styles.scrollableTextContainer}>
            <ScrollView
              showsVerticalScrollIndicator={true}
              nestedScrollEnabled={true} // important to make scroll work
            >
              {/* Welcome Section */}
              <ThemedView style={[styles.titleContainer, { backgroundColor: 'transparent' }]}>
                <ThemedText type="title" style={{ fontSize: 18 }}>
                  Welcome to the Demo!
                </ThemedText>
                <HelloWave />
              </ThemedView>

              {/* Step 1 */}
              <ThemedView style={[styles.stepContainer, { backgroundColor: 'transparent' }]}>
                <ThemedText type="subtitle" style={{ fontSize: 14 }}>
                  Step 1: Introduction
                </ThemedText>
                <ThemedText style={{ fontSize: 12 }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                  incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                  exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                  incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                  exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </ThemedText>
              </ThemedView>

              {/* Step 2 */}
              <ThemedView style={[styles.stepContainer, { backgroundColor: 'transparent' }]}>
                <Link href="/modal">
                  <Link.Trigger>
                    <ThemedText type="subtitle" style={{ fontSize: 14 }}>
                      Step 2: Explore
                    </ThemedText>
                  </Link.Trigger>
                  <Link.Preview />
                </Link>
                <ThemedText style={{ fontSize: 12 }}>
                  Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et
                  commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.
                  Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.
                  Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et
                  commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.
                </ThemedText>
              </ThemedView>
            </ScrollView>
          </View>
        </View>
      </SafeAreaView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  stepContainer: { gap: 6, marginBottom: 8 },
  supraImage: {
    width: '100%',
    height: 250, // header height
    resizeMode: 'cover',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 6,
    padding: 8,
    marginBottom: 10,
    fontSize: 14,
  },
  pressable: {
    backgroundColor: '#c7e70ed0',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 6,
  },
  scrollableTextContainer: {
    height: 300, // fixed height for text scroll
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#111',
  },
});
