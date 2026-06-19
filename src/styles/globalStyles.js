import { StyleSheet } from "react-native";
import COLORS from "../constants/colors";

const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.text,
  },

  subtitle: {
    fontSize: 16,
    color: COLORS.textLight,
    marginTop: 6,
  },
});

export default globalStyles;