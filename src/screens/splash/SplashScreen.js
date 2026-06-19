import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  Animated,
} from "react-native";
import globalStyles from "../../styles/globalStyles";
import COLORS from "../../constants/colors";

function SplashScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace("RoleSelection");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={globalStyles.center}>
      <Animated.View
        style={{
          opacity: fadeAnim,
          alignItems: "center",
        }}
      >
       <Image
  source={require("../../assets/images/logo.png")}
  style={{
    width: 180,
    height: 180,
    resizeMode: "contain",
    marginBottom: 20,
    borderRadius: 100,
  }}
/>

        <Text
          style={[
            globalStyles.title,
            {
              color: COLORS.primary,
              fontSize: 36,
              marginBottom: 8,
            },
          ]}
        >
          DairyMart
        </Text>

        <Text
          style={[
            globalStyles.subtitle,
            {
              textAlign: "center",
            },
          ]}
        >
          Fresh Dairy, Delivered Daily
        </Text>
      </Animated.View>
    </View>
  );
}

export default SplashScreen;