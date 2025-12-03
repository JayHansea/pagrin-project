import { useTheme } from "@/context/themeContext";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Ionicons name="color-palette" size={60} color={theme.primary} />
        <Text style={[styles.title, { color: theme.text }]}>Hello Pagrin!</Text>
        <Text style={[styles.subtitle, { color: theme.subText }]}>
          This app demonstrates global theming.
        </Text>

        <TouchableOpacity
          style={[styles.btn, { backgroundColor: theme.primary }]}
        >
          <Text style={styles.btnText}>Primary Button</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    padding: 30,
    borderRadius: 16,
    alignItems: "center",
    width: "100%",
    elevation: 4,
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  title: { fontSize: 24, fontWeight: "bold", marginTop: 15 },
  subtitle: {
    fontSize: 16,
    marginTop: 5,
    marginBottom: 20,
    textAlign: "center",
  },
  btn: { paddingVertical: 12, paddingHorizontal: 24, borderRadius: 30 },
  btnText: { color: "#FFF", fontWeight: "bold" },
});
