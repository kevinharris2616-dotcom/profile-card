import React from "react";
import { StyleSheet, View, Text, Image, ScrollView, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require("./assets/profile.png")}
          style={styles.avatar}
        />
        <Text style={styles.name}>Kevin Harris</Text>
        <Text style={styles.course}>3rd Year Student</Text>
      </View>

      {/* BODY (scrollable) */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.bioText}>
          Hi! I am a 3rd year IT student who loves building mobile apps and
          learning new tools. I enjoy turning small ideas into working
          projects, and I am currently learning React Native through Expo so
          that I can build apps that run on both Android and iOS from a single
          codebase. Outside of coding, I like exploring new frameworks,
          joining hackathons, and helping classmates debug their own projects.
        </Text>

        <Text style={styles.sectionTitle}>Hobbies</Text>
        <Text style={styles.hobbyItem}>• Reading</Text>
        <Text style={styles.hobbyItem}>• Gaming</Text>
        <Text style={styles.hobbyItem}>• Basketball</Text>
        <Text style={styles.hobbyItem}>• Cooking</Text>

        <Text style={styles.sectionTitle}>Online Photo (url)</Text>
        <Image
          source={{ uri: "https://picsum.photos/300/200" }}
          style={styles.onlineImage}
        />
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Kevin Harris</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    backgroundColor: "#f2f2f2",
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
  },
  course: {
    fontSize: 14,
    color: "#555555",
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 6,
  },
  bioText: {
    fontSize: 14,
    lineHeight: 20,
  },
  hobbyItem: {
    fontSize: 14,
    marginBottom: 4,
  },
  onlineImage: {
    width: 250,
    height: 180,
    borderRadius: 8,
    marginTop: 8,
  },
  footer: {
    paddingVertical: 10,
    alignItems: "center",
    backgroundColor: "#f2f2f2",
  },
  footerText: {
    fontSize: 12,
    color: "#777777",
  },
});
