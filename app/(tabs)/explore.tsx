import { useTheme } from "@/context/themeContext";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ProfileScreen() {
  const { theme } = useTheme();

  const MenuItem = ({
    icon,
    label,
  }: {
    icon: keyof typeof Ionicons.glyphMap;
    label: string;
  }) => (
    <TouchableOpacity
      style={[styles.menuItem, { backgroundColor: theme.card }]}
    >
      <View style={styles.menuLeft}>
        <View style={[styles.iconBox, { backgroundColor: theme.background }]}>
          <Ionicons name={icon} size={20} color={theme.primary} />
        </View>
        <Text style={[styles.menuText, { color: theme.text }]}>{label}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={theme.subText} />
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      {/* Header Section */}
      <View style={[styles.header, { backgroundColor: theme.card }]}>
        <View style={[styles.avatarContainer, { borderColor: theme.primary }]}>
          <Ionicons name="person" size={50} color={theme.primary} />
        </View>
        <Text style={[styles.name, { color: theme.text }]}>Jane Doe</Text>
        <Text style={[styles.role, { color: theme.subText }]}>
          Senior Mobile Engineer
        </Text>

        <TouchableOpacity
          style={[styles.editButton, { backgroundColor: theme.primary }]}
        >
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Statistics Section */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.statNumber, { color: theme.primary }]}>12</Text>
          <Text style={[styles.statLabel, { color: theme.subText }]}>
            Projects
          </Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.statNumber, { color: theme.primary }]}>5.0</Text>
          <Text style={[styles.statLabel, { color: theme.subText }]}>
            Rating
          </Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.statNumber, { color: theme.primary }]}>850</Text>
          <Text style={[styles.statLabel, { color: theme.subText }]}>
            Hours
          </Text>
        </View>
      </View>

      {/* Menu Options */}
      <View style={styles.menuContainer}>
        <MenuItem icon="notifications-outline" label="Notifications" />
        <MenuItem icon="shield-checkmark-outline" label="Privacy & Security" />
        <MenuItem icon="help-circle-outline" label="Help & Support" />
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton}>
        <Text style={[styles.logoutText, { color: theme.subText }]}>
          Log Out
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    alignItems: "center",
    paddingVertical: 30,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: "rgba(0,0,0,0.03)",
  },
  name: { fontSize: 22, fontWeight: "bold", marginBottom: 5 },
  role: { fontSize: 14, marginBottom: 20 },
  editButton: { paddingVertical: 10, paddingHorizontal: 25, borderRadius: 20 },
  editButtonText: { color: "white", fontWeight: "bold" },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    marginTop: 10,
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    padding: 15,
    borderRadius: 12,
    marginHorizontal: 5,
    elevation: 2,
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  statNumber: { fontSize: 20, fontWeight: "bold" },
  statLabel: { fontSize: 12, marginTop: 4 },

  menuContainer: { paddingHorizontal: 20, marginTop: 10 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 1,
  },
  menuLeft: { flexDirection: "row", alignItems: "center" },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  menuText: { fontSize: 16, fontWeight: "500" },

  logoutButton: { alignItems: "center", padding: 20, marginBottom: 30 },
  logoutText: { fontSize: 16, fontWeight: "500" },
});
