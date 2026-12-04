import React from "react";
import { Platform, StyleSheet, View, type ViewStyle } from "react-native";
import { BlurView } from "expo-blur";

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  dark?: boolean;
  intensity?: number;
}

/**
 * Latest Glassmorphism Card for React Native (iOS / Android / Web)
 * Anchored on The Hind Guru Academy #363C7A palette.
 */
export function GlassCard({ children, style, dark = false, intensity = 38 }: GlassCardProps) {
  return (
    <View style={[styles.wrapper, dark ? styles.darkWrapper : styles.lightWrapper, style]}>
      {Platform.OS !== "web" ? (
        <BlurView intensity={intensity} tint={dark ? "dark" : "light"} style={styles.blurInner}>
          {children}
        </BlurView>
      ) : (
        <View style={styles.blurInner}>{children}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
    shadowColor: "#363C7A",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.16,
    shadowRadius: 20,
    elevation: 5,
  },
  lightWrapper: {
    backgroundColor: "rgba(255, 255, 255, 0.78)",
    borderColor: "rgba(255, 255, 255, 0.85)",
  },
  darkWrapper: {
    backgroundColor: "rgba(54, 60, 122, 0.90)",
    borderColor: "rgba(255, 255, 255, 0.24)",
  },
  blurInner: {
    padding: 18,
  },
});
