import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";

import COLORS from "../../constants/colors";

function LoginScreen({ route, navigation }) {
  const { role } = route.params;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secureText, setSecureText] = useState(true);

  const handleLogin = () => {
    console.log("Role:", role);
    console.log("Email:", email);
    console.log("Password:", password);

    // Navigate to Home later
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>
        {role === "customer" ? "Customer Login" : "Supplier Login"}
      </Text>

      <Text style={styles.subtitle}>
        Welcome back!
      </Text>

      <TextInput
        placeholder="Email Address"
        placeholderTextColor="#888"
        style={styles.input}
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Password"
          placeholderTextColor="#888"
          style={styles.passwordInput}
          secureTextEntry={secureText}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          onPress={() => setSecureText(!secureText)}
        >
          <Text style={styles.showText}>
            {secureText ? "Show" : "Hide"}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity>
        <Text style={styles.forgot}>
          Forgot Password?
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={handleLogin}
      >
        <Text style={styles.loginText}>
          Login
        </Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.register}>
          Don't have an account? Register
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 25,
    justifyContent: "center",
  },

  logo: {
    width: 130,
    height: 130,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: COLORS.text,
  },

  subtitle: {
    textAlign: "center",
    color: COLORS.textLight,
    marginTop: 8,
    marginBottom: 35,
    fontSize: 16,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 18,
    fontSize: 16,
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
  },

  passwordInput: {
    flex: 1,
    fontSize: 16,
  },

  showText: {
    color: COLORS.primary,
    fontWeight: "600",
  },

  forgot: {
    alignSelf: "flex-end",
    marginTop: 12,
    color: COLORS.primary,
    marginBottom: 30,
  },

  loginButton: {
    backgroundColor: COLORS.primary,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
  },

  loginText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 18,
  },

  register: {
    marginTop: 25,
    textAlign: "center",
    color: COLORS.primary,
    fontSize: 15,
  },
});

export default LoginScreen;