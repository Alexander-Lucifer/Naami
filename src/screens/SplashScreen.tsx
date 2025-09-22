import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { APP_NAME } from '../config';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export default function SplashScreen({ navigation }: Props) {
  useEffect(() => {
    const run = async () => {
      const token = await AsyncStorage.getItem('auth_token');
      setTimeout(() => {
        if (token) navigation.replace('Main');
        else navigation.replace('Auth');
      }, 1200);
    };
    run();
  }, [navigation]);

  return (
    <View style={styles.bg}>
      <View style={styles.overlay}>
        <Text style={styles.title}>{APP_NAME}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#F9F1D2' },
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
});
