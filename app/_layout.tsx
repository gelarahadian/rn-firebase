import { Stack } from "expo-router";
import { AuthProvider } from "../contexts/AuthContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack initialRouteName="Auth-Screen/Login">
        <Stack.Screen
          name="Auth-Screen/Login"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Auth-Screen/Register"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
    </AuthProvider>
  );
}
