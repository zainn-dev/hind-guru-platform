import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Ellipse, G, Line, Path, Polygon, Rect } from "react-native-svg";

/**
 * Animated 2D Scholar Character for React Native ("Guru Buddy")
 * Uses #363C7A indigo blazer, #FFD447 tie & tassel, floating bounce, and waving hand!
 */
export function AnimatedScholar2D({ tip = "Learn. Practice. Achieve!" }: { tip?: string }) {
  const floatAnim = useRef(new Animated.Value(0)).current;
  const waveAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -9,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    const waveLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(waveAnim, {
          toValue: 1,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(waveAnim, {
          toValue: 0,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.04, duration: 1400, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1400, useNativeDriver: true }),
      ])
    );

    floatLoop.start();
    waveLoop.start();
    pulseLoop.start();

    return () => {
      floatLoop.stop();
      waveLoop.stop();
      pulseLoop.stop();
    };
  }, [floatAnim, waveAnim, pulseAnim]);

  const tipTranslate = waveAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -3],
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.speechBubble, { transform: [{ translateY: tipTranslate }, { scale: pulseAnim }] }]}>
        <View style={styles.dot} />
        <Text style={styles.speechText}>{tip}</Text>
      </Animated.View>

      <Animated.View style={{ transform: [{ translateY: floatAnim }] }}>
        <Svg width={180} height={190} viewBox="0 0 260 280">
          {/* Ambient Halo */}
          <Circle cx="130" cy="145" r="102" fill="#FFD447" fillOpacity={0.18} />
          <Ellipse cx="130" cy="260" rx="58" ry="9" fill="#363C7A" fillOpacity={0.22} />

          {/* Blazer */}
          <Path d="M72 246 C72 184, 188 184, 188 246 Z" fill="#363C7A" stroke="#FFFFFF" strokeWidth="3" />
          <Polygon points="118,186 130,206 142,186" fill="#FFFFFF" />
          <Polygon points="126,198 134,198 136,232 130,240 124,232" fill="#FFD447" />

          {/* Waving Left Arm */}
          <Path
            d="M78 202 C54 190, 44 166, 48 148"
            stroke="#363C7A"
            strokeWidth="16"
            strokeLinecap="round"
            fill="none"
          />
          <Circle cx="48" cy="144" r="10" fill="#F9C9A5" />

          {/* Right Arm + Book */}
          <Path
            d="M182 204 C202 210, 206 226, 194 234"
            stroke="#363C7A"
            strokeWidth="16"
            strokeLinecap="round"
            fill="none"
          />
          <Rect x="164" y="212" width="46" height="32" rx="6" fill="#FFD447" stroke="#363C7A" strokeWidth="2.5" />
          <Line x1="172" y1="222" x2="202" y2="222" stroke="#363C7A" strokeWidth="2" />
          <Line x1="172" y1="230" x2="195" y2="230" stroke="#363C7A" strokeWidth="2" />

          {/* Head */}
          <Rect x="118" y="156" width="24" height="24" rx="8" fill="#F2B990" />
          <Circle cx="130" cy="122" r="46" fill="#F9C9A5" stroke="#363C7A" strokeWidth="2.5" />
          <Path d="M84 114 C86 72, 174 72, 176 114 C162 94, 102 94, 84 114 Z" fill="#242856" />

          {/* Graduation Cap */}
          <Polygon points="130,52 184,72 130,90 76,72" fill="#363C7A" stroke="#FFFFFF" strokeWidth="2" />
          <Rect x="104" y="79" width="52" height="12" rx="4" fill="#242856" />
          <Line x1="176" y1="74" x2="176" y2="104" stroke="#FFD447" strokeWidth="3" />
          <Circle cx="176" cy="107" r="4.5" fill="#FFD447" />

          {/* Glasses & Eyes */}
          <Rect x="97" y="114" width="26" height="18" rx="6" fill="#FFFFFF" fillOpacity={0.45} stroke="#363C7A" strokeWidth="3" />
          <Rect x="137" y="114" width="26" height="18" rx="6" fill="#FFFFFF" fillOpacity={0.45} stroke="#363C7A" strokeWidth="3" />
          <Line x1="123" y1="122" x2="137" y2="122" stroke="#363C7A" strokeWidth="3" />
          <Circle cx="110" cy="123" r="4" fill="#101828" />
          <Circle cx="150" cy="123" r="4" fill="#101828" />
          <Path d="M116 141 Q130 153 144 141" stroke="#363C7A" strokeWidth="3" strokeLinecap="round" fill="none" />
        </Svg>
      </Animated.View>
    </View>
  );
}

/**
 * Animated 2D Guru AI Bot Character for React Native
 */
export function AnimatedGuruAi2D({ thinking = false }: { thinking?: boolean }) {
  const bobAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bobAnim, {
          toValue: thinking ? -10 : -5,
          duration: thinking ? 450 : 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(bobAnim, {
          toValue: 0,
          duration: thinking ? 450 : 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [bobAnim, thinking]);

  return (
    <Animated.View style={{ transform: [{ translateY: bobAnim }], alignItems: "center" }}>
      <Svg width={96} height={96} viewBox="0 0 180 180">
        <Line x1="90" y1="22" x2="90" y2="42" stroke="#363C7A" strokeWidth="4" strokeLinecap="round" />
        <Circle cx="90" cy="18" r="9" fill="#FFD447" />
        <Rect x="34" y="42" width="112" height="84" rx="28" fill="#363C7A" stroke="#FFFFFF" strokeWidth="3" />
        <Rect x="48" y="58" width="84" height="44" rx="16" fill="#101828" />
        <Circle cx="72" cy="78" r="8" fill="#FFD447" />
        <Circle cx="108" cy="78" r="8" fill="#FFD447" />
        <Path d="M72 93 Q90 101 108 93" stroke="#159BEF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <Rect x="22" y="66" width="12" height="34" rx="6" fill="#FFD447" />
        <Rect x="146" y="66" width="12" height="34" rx="6" fill="#FFD447" />
        <G>
          <Rect x="58" y="132" width="64" height="30" rx="14" fill="#363C7A" stroke="#FFFFFF" strokeWidth="2.5" />
        </G>
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  speechBubble: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderColor: "rgba(54, 60, 122, 0.25)",
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    marginBottom: 4,
    shadowColor: "#363C7A",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FFD447",
    marginRight: 8,
  },
  speechText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#363C7A",
  },
});
