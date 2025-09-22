import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ScrollView, Switch } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton';
import { colors, radii, spacing, typography } from '../../theme';
import { login, signupCommon } from '../../api/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation';


type Props = NativeStackScreenProps<RootStackParamList, 'Auth'>;

export default function AuthScreen({ navigation }: Props) {
  const [tab, setTab] = useState<'signup' | 'login'>('signup');
  const [prefillEmail, setPrefillEmail] = useState('');

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View style={styles.container}>
        <View style={styles.hero} />
        <View style={styles.card}>
          <View style={styles.tabRow}>
            <TouchableOpacity onPress={() => setTab('signup')}><Text style={[styles.tab, tab==='signup' && styles.tabActive]}>Sign Up</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => setTab('login')}><Text style={[styles.tab, tab==='login' && styles.tabActive]}>Log In</Text></TouchableOpacity>
          </View>
          {tab === 'signup' ? (
            <SignupForm
              onSuccessEmail={(email) => {
                setPrefillEmail(email);
                setTab('login');
              }}
            />
          ) : (
            <LoginForm onSuccess={() => navigation.replace('Main')} prefillEmail={prefillEmail} />
          )}
        </View>
      </View>
    </ScrollView>
  );
}

function SignupForm({ onSuccessEmail }: { onSuccessEmail: (email: string) => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!agree) return Alert.alert('Terms', 'Please agree to the Terms and Privacy Policy');
    try {
      setLoading(true);
      await signupCommon({ email, password });
      Alert.alert('Sign Up', 'Account created. Please log in.');
      onSuccessEmail(email);
    } catch (e: any) {
      Alert.alert('Sign Up failed', e?.response?.data?.message || e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <TextInput style={styles.input} placeholder="Full Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <View style={styles.rowBetween}>
        <Switch value={agree} onValueChange={setAgree} />
        <Text style={{ marginLeft: spacing.sm, color: colors.mutedText, flex: 1 }}>I agree to the Terms and Privacy Policy</Text>
      </View>
      <PrimaryButton title={loading ? 'Signing Up...' : 'Sign Up'} onPress={submit} style={{ marginTop: spacing.md }} disabled={loading} />
      <Text style={styles.or}>Or sign up with</Text>
      <View style={styles.oauthRow}>
        <View style={styles.oauthBtn}><Text>Google</Text></View>
        <View style={styles.oauthBtn}><Text>Facebook</Text></View>
      </View>
    </View>
  );
}

function LoginForm({ onSuccess, prefillEmail }: { onSuccess: () => void; prefillEmail?: string }) {
  const [email, setEmail] = useState(prefillEmail || '');
  const [password, setPassword] = useState('');
  const [stay, setStay] = useState(true);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!email || !password) {
      Alert.alert('Missing info', 'Please enter email and password');
      return;
    }
    try {
      setLoading(true);
      const res = await login({ email, password });
      const token = res?.access_token || res?.token;
      if (token) await AsyncStorage.setItem('auth_token', token);
      else {
        Alert.alert('Login', 'No token returned by server.');
        return;
      }
      onSuccess();
    } catch (e: any) {
      const serverMsg = e?.response?.data?.message || e.message;
      Alert.alert('Login failed', serverMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <View style={[styles.rowBetween, { marginBottom: spacing.sm }]}>
        <Text style={{ color: colors.mutedText }}>Stay Logged In</Text>
        <Switch value={stay} onValueChange={setStay} />
      </View>
      <PrimaryButton title={loading ? 'Logging In...' : 'Log In'} onPress={submit} disabled={loading} />
      <Text style={styles.or}>Or log in with</Text>
      <View style={styles.oauthRow}>
        <View style={styles.oauthBtn}><Text>Google</Text></View>
        <View style={styles.oauthBtn}><Text>Facebook</Text></View>
        <View style={styles.oauthBtn}><Text>Apple</Text></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  hero: { width: '100%', height: 120, opacity: 0.9 },
  card: {
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  tabRow: { flexDirection: 'row', gap: spacing.lg, marginBottom: spacing.md },
  tab: { color: colors.mutedText, fontWeight: '600' },
  tabActive: { color: colors.text, textDecorationLine: 'underline' },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  rowBetween: { flexDirection: 'row', alignItems: 'center' },
  or: { textAlign: 'center', color: colors.mutedText, marginVertical: spacing.md },
  oauthRow: { flexDirection: 'row', gap: spacing.md, justifyContent: 'center' },
  oauthBtn: { backgroundColor: '#F3F4F6', paddingVertical: spacing.sm, paddingHorizontal: spacing.lg, borderRadius: radii.pill },
});
