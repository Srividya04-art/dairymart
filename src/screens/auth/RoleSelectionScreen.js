import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";

import COLORS from "../../constants/colors";
import SelectionCard from "../../components/common/SelectionCard";

function RoleSelectionScreen({ navigation }) {
  const [selectedRole, setSelectedRole] = useState("");

  const handleContinue = () => {
    if (!selectedRole) return;

    // We'll connect this to Login later
    navigation.navigate("Login", {
    role: selectedRole,
  });
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>Welcome to DairyMart</Text>

      <Text style={styles.subtitle}>
        Choose how you'd like to continue
      </Text>

      <View style={styles.cardContainer}>
        <SelectionCard
          title="Customer"
          subtitle="Order fresh dairy products"
          icon="🛒"
          selected={selectedRole === "customer"}
          onPress={() => setSelectedRole("customer")}
        />

        <SelectionCard
          title="Supplier"
          subtitle="Sell & manage your dairy products"
          icon="🏪"
          selected={selectedRole === "supplier"}
          onPress={() => setSelectedRole("supplier")}
        />
      </View>

      <TouchableOpacity
        style={[
          styles.button,
          !selectedRole && styles.disabledButton,
        ]}
        disabled={!selectedRole}
        onPress={handleContinue}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 25,
    paddingTop: 60,
  },

  logo: {
    width: 140,
    height: 140,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 15,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: COLORS.text,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: COLORS.textLight,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 40,
  },

  cardContainer: {
    flex: 1,
  },

  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 35,
  },

  disabledButton: {
    backgroundColor: "#CFCFCF",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});

export default RoleSelectionScreen;