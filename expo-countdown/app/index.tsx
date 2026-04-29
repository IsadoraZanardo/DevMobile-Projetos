import React, { useEffect, useState } from 'react';
import { Animated, Button, StyleSheet, TextInput, View } from 'react-native';

const TimerApp = () => {
  const [time, setTime] = useState(0);
  const [inputTime, setInputTime] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<'up' | 'down'>('up');

  const animatedValue = new Animated.Value(1);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => {
          if (mode === 'up') return prev + 1;

          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, mode]);

  useEffect(() => {
    if (isRunning) {
      const animation = Animated.loop(
        Animated.sequence([
          Animated.timing(animatedValue, {
            toValue: 1.2,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(animatedValue, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      );

      animation.start();
      return () => animation.stop();
    } else {
      animatedValue.setValue(1);
    }
  }, [isRunning]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hrs.toString().padStart(2, '0')}:${mins
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startCountdown = () => {
    const seconds = parseInt(inputTime);
    if (!isNaN(seconds) && seconds > 0) {
      setTime(seconds);
      setMode('down');
      setIsRunning(true);
    }
  };

  return (
    <View style={styles.container}>
      <Animated.Text
        style={[styles.timer, { transform: [{ scale: animatedValue }] }]}
      >
        {formatTime(time)}
      </Animated.Text>

      <TextInput
        style={styles.input}
        placeholder="Tempo em segundos"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
        value={inputTime}
        onChangeText={setInputTime}
      />

      <View style={styles.buttonContainer}>
        <Button title="Regressiva" onPress={startCountdown} />

        <Button
          title="Progressiva"
          onPress={() => {
            setMode('up');
            setIsRunning(true);
          }}
        />

        <Button
          title="Reiniciar"
          onPress={() => {
            setIsRunning(false);
            setTime(0);
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#7a0064',
  },
  timer: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#FFF',
    color: '#FFF',
    width: 200,
    padding: 10,
    marginBottom: 20,
    textAlign: 'center',
  },
  buttonContainer: {
    gap: 10,
  },
});

export default TimerApp;