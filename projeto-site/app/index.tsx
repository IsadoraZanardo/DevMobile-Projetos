import { useState } from "react";
import { router } from "expo-router";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [secure, setSecure] = useState<boolean>(true);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </Pressable>
          <Text style={styles.headerTitle}>Login</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Icon */}
        <View style={styles.iconContainer}>
          <Ionicons name="notifications" size={40} color="#2563EB" />
        </View>

        {/* Title */}
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>
          Stay on top of your tasks and notifications.
        </Text>

        {/* Email */}
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter your password"
            secureTextEntry={secure}
            value={password}
            onChangeText={setPassword}
          />
          <Pressable onPress={() => setSecure(!secure)}>
            <Ionicons
              name={secure ? "eye-off" : "eye"}
              size={20}
              color="#888"
            />
          </Pressable>
        </View>

        <Pressable>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </Pressable>

        {/* Login Button */}
        <Pressable
          style={styles.loginButton}
          onPress={() => router.replace("/Cliente/aba1")}
        >
          <Text style={styles.loginText}>Login</Text>
        </Pressable>

        {/* Divider */}
        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.orText}>OR CONTINUE WITH</Text>
          <View style={styles.line} />
        </View>

        {/* Social Buttons */}
        <View style={styles.socialContainer}>
          <Pressable style={styles.socialButton}>
            <Text>Google</Text>
          </Pressable>

          <Pressable style={styles.socialButton}>
            <Text>Apple</Text>
          </Pressable>
        </View>

        {/* Sign Up */}
        <View style={styles.signupContainer}>
          <Text>Don't have an account? </Text>
          <Pressable>
            <Text style={styles.signupText}>Sign Up</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FB",
    alignItems: "center",
  },

  content: {
    width: "100%",
    maxWidth: 420, // 👈 limita largura no Web
    paddingHorizontal: 25,
    paddingTop: 50,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  iconContainer: {
    alignSelf: "center",
    backgroundColor: "#E8EDFF",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    color: "#6B7280",
    marginBottom: 30,
    marginTop: 5,
  },

  label: {
    fontWeight: "600",
    marginBottom: 5,
  },

  input: {
    backgroundColor: "#EEF1F6",
    height: 50,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEF1F6",
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 10,
  },

  passwordInput: {
    flex: 1,
  },

  forgot: {
    color: "#2563EB",
    textAlign: "right",
    marginBottom: 15,
  },

  loginButton: {
    backgroundColor: "#2563EB",
    height: 55,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
  },

  loginText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 25,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#D1D5DB",
  },

  orText: {
    marginHorizontal: 10,
    fontSize: 12,
    color: "#6B7280",
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  socialButton: {
    flex: 1,
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 5,
  },

  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 30,
  },

  signupText: {
    color: "#2563EB",
    fontWeight: "600",
  },
});