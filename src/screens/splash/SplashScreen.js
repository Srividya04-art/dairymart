import React from "react";
import { View, Text } from "react-native";
import globalStyles from "../../styles/globalStyles";
import COLORS from "../../constants/colors";

function SplashScreen() {
  return (
    <View style={globalStyles.center}>
      <Text
        style={[
          globalStyles.title,
          {
            color: COLORS.primary,
            fontSize: 36,
          },
        ]}
      >
        DairyMart
      </Text>

      <Text style={globalStyles.subtitle}>
        Fresh Dairy, Delivered Daily
      </Text>
    </View>
  );
}

export default SplashScreen;