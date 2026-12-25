import { Stack } from 'expo-router';
import Head from 'expo-router/head';

export default function RootLayout() {
  return (
    <Head.Provider>
      <Stack screenOptions={{ headerShown: false }} />
    </Head.Provider>
  );
}
