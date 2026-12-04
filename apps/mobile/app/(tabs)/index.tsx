import React, { useState } from "react";
import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Award, MessageSquare, Phone, Play, Sparkles, Video } from "lucide-react-native";
import { AnimatedGuruAi2D, AnimatedScholar2D } from "../../src/components/AnimatedScholar2D";
import { GlassCard } from "../../src/components/GlassCard";
import { HIND_GURU_SITE_DATA, MOBILE_COURSES } from "../../src/lib/mobileData";

const CHARACTER_TIPS = [
  "Learn. Practice. Achieve!",
  "Up to 90% Scholarship Open!",
  "Ask Guru AI 24/7 Doubts!",
  "NEET • IIT-JEE • CUET • CLAT",
];

export default function MobileHomeScreen() {
  const router = useRouter();
  const [tipIdx, setTipIdx] = useState(0);
  const [logoError, setLogoError] = useState(false);

  return (
    <LinearGradient colors={["#EEF2FF", "#EAF5FF", "#F8FAFF"]} style={styles.gradientBg}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Sticky Top Brand Header with Official Logo URL from thehindguru.com */}
          <GlassCard style={styles.headerCard}>
            <View style={styles.headerRow}>
              <View style={styles.brandRow}>
                {!logoError ? (
                  <Image
                    source={{ uri: HIND_GURU_SITE_DATA.brand.logoUrl }}
                    style={styles.logoImage}
                    resizeMode="contain"
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <View style={styles.logoFallback}>
                    <Text style={styles.logoFallbackText}>HG</Text>
                  </View>
                )}
                <View>
                  <Text style={styles.brandTitle}>THE HIND GURU</Text>
                  <Text style={styles.brandSub}>Academy • New Delhi</Text>
                </View>
              </View>
              <TouchableOpacity
                onPress={() => Linking.openURL("tel:+919206961786")}
                style={styles.callBtn}
              >
                <Phone color="#FFD447" size={14} />
                <Text style={styles.callBtnText}>Call</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>

          {/* Hero Section with Animated 2D Scholar Character */}
          <GlassCard dark style={styles.heroCard}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>ADMISSION OPEN • UP TO 90% SCHOLARSHIP</Text>
            </View>

            <Text style={styles.heroTitle}>Learn. Practice. Achieve.</Text>
            <Text style={styles.heroSubtitle}>{HIND_GURU_SITE_DATA.brand.heroSupportingText}</Text>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setTipIdx((i) => (i + 1) % CHARACTER_TIPS.length)}
              style={styles.characterBox}
            >
              <AnimatedScholar2D tip={CHARACTER_TIPS[tipIdx]} />
              <Text style={styles.tapHint}>Tap Scholar Character for next tip</Text>
            </TouchableOpacity>

            <View style={styles.heroCtaRow}>
              <TouchableOpacity
                onPress={() => router.push("/(tabs)/courses")}
                style={styles.primaryGoldBtn}
              >
                <Text style={styles.primaryGoldBtnText}>Explore Courses</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => router.push("/(tabs)/guru-ai")}
                style={styles.secondaryGlassBtn}
              >
                <Text style={styles.secondaryGlassBtnText}>Ask Guru AI</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>

          {/* Stats Strip */}
          <View style={styles.statsGrid}>
            {HIND_GURU_SITE_DATA.stats.map((s) => (
              <GlassCard key={s.label} style={styles.statCard}>
                <Text style={styles.statVal}>{s.value}</Text>
                <Text style={styles.statLbl}>{s.label}</Text>
              </GlassCard>
            ))}
          </View>

          {/* 4 Quick Access Modules */}
          <Text style={styles.sectionTitle}>Learning Ecosystem</Text>
          <View style={styles.quickGrid}>
            {[
              { title: "Guru Shorts", sub: "60s Video Hacks", icon: Play, route: "/(tabs)/more" as const },
              { title: "Guru AI", sub: "24/7 AI Tutor", icon: Sparkles, route: "/(tabs)/guru-ai" as const },
              { title: "Guru Connect", sub: "Faculty Chat", icon: MessageSquare, route: "/(tabs)/more" as const },
              { title: "Quick Meet", sub: "1-on-1 Slots", icon: Video, route: "/(tabs)/more" as const },
            ].map((q) => (
              <TouchableOpacity key={q.title} onPress={() => router.push(q.route)} style={styles.quickItem}>
                <GlassCard style={styles.quickCard}>
                  <View style={styles.quickIconBox}>
                    <q.icon color="#FFD447" size={20} />
                  </View>
                  <Text style={styles.quickTitle}>{q.title}</Text>
                  <Text style={styles.quickSub}>{q.sub}</Text>
                </GlassCard>
              </TouchableOpacity>
            ))}
          </View>

          {/* Featured Courses */}
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Popular Programs</Text>
            <TouchableOpacity onPress={() => router.push("/(tabs)/courses")}>
              <Text style={styles.linkText}>View All →</Text>
            </TouchableOpacity>
          </View>

          {MOBILE_COURSES.slice(0, 3).map((c) => (
            <GlassCard key={c.id} style={styles.courseCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.courseCat}>{c.category.replace("_", " ")}</Text>
                <Text style={styles.courseFee}>{c.fee}</Text>
              </View>
              <Text style={styles.courseTitle}>{c.title}</Text>
              <Text style={styles.courseMeta}>
                {c.eligibility} • {c.duration}
              </Text>
            </GlassCard>
          ))}

          {/* Why Hind Guru */}
          <Text style={styles.sectionTitle}>Why The Hind Guru Academy</Text>
          {HIND_GURU_SITE_DATA.highlights.map((h) => (
            <GlassCard key={h.id} style={styles.highlightCard}>
              <View style={styles.highlightRow}>
                <Award color="#363C7A" size={20} />
                <View style={styles.flex1}>
                  <Text style={styles.highlightTitle}>{h.title}</Text>
                  <Text style={styles.highlightDesc}>{h.description}</Text>
                </View>
              </View>
            </GlassCard>
          ))}

          {/* Real Testimonials from thehindguru.com */}
          <Text style={styles.sectionTitle}>Student Testimonials</Text>
          {HIND_GURU_SITE_DATA.testimonials.slice(0, 3).map((t) => (
            <GlassCard key={t.id} style={styles.highlightCard}>
              <Text style={styles.quoteText}>“{t.quote}”</Text>
              <Text style={styles.quoteAuthor}>— {t.studentName}</Text>
            </GlassCard>
          ))}
        </ScrollView>

        {/* Bottom-Right Floating 2D Guru AI Toggle Pill */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => router.push("/(tabs)/guru-ai")}
          style={styles.floatingGuruBtn}
        >
          <View style={styles.floatingGuruLabel}>
            <Text style={styles.floatingGuruTitle}>Hii! Guru AI</Text>
            <Text style={styles.floatingGuruSub}>Tap to Ask</Text>
          </View>
          <View style={{ transform: [{ scale: 0.48 }], width: 46, height: 46, justifyContent: "center" }}>
            <AnimatedGuruAi2D />
          </View>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBg: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: { padding: 16, gap: 14, paddingBottom: 32 },
  headerCard: { borderRadius: 20 },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  logoImage: { width: 42, height: 42, borderRadius: 10 },
  logoFallback: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#363C7A",
    alignItems: "center",
    justifyContent: "center",
  },
  logoFallbackText: { color: "#FFD447", fontWeight: "800", fontSize: 15 },
  brandTitle: { fontSize: 14, fontWeight: "800", color: "#363C7A" },
  brandSub: { fontSize: 11, color: "#64748B", fontWeight: "600" },
  callBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#363C7A",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  callBtnText: { color: "#FFFFFF", fontSize: 12, fontWeight: "700" },
  heroCard: { gap: 10 },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#FFD447",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: { color: "#363C7A", fontSize: 10, fontWeight: "800" },
  heroTitle: { color: "#FFFFFF", fontSize: 28, fontWeight: "900", letterSpacing: -0.5 },
  heroSubtitle: { color: "rgba(255,255,255,0.86)", fontSize: 13, lineHeight: 19 },
  characterBox: { alignItems: "center", paddingVertical: 6 },
  tapHint: { color: "#FFD447", fontSize: 11, fontWeight: "600", marginTop: 2 },
  heroCtaRow: { flexDirection: "row", gap: 10, marginTop: 6 },
  primaryGoldBtn: {
    flex: 1,
    backgroundColor: "#FFD447",
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: "center",
  },
  primaryGoldBtnText: { color: "#363C7A", fontWeight: "800", fontSize: 13 },
  secondaryGlassBtn: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.16)",
    borderColor: "rgba(255,255,255,0.35)",
    borderWidth: 1,
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: "center",
  },
  secondaryGlassBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 13 },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  statCard: { width: "48%" },
  statVal: { fontSize: 22, fontWeight: "900", color: "#363C7A" },
  statLbl: { fontSize: 12, fontWeight: "600", color: "#64748B", marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: "800", color: "#101828", marginTop: 6 },
  quickGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  quickItem: { width: "48%" },
  quickCard: { gap: 6 },
  quickIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#363C7A",
    alignItems: "center",
    justifyContent: "center",
  },
  quickTitle: { fontSize: 14, fontWeight: "800", color: "#101828" },
  quickSub: { fontSize: 11, color: "#64748B" },
  rowBetween: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  linkText: { fontSize: 13, fontWeight: "700", color: "#363C7A" },
  courseCard: { gap: 6 },
  courseCat: { fontSize: 11, fontWeight: "800", color: "#363C7A" },
  courseFee: { fontSize: 12, fontWeight: "800", color: "#159B72" },
  courseTitle: { fontSize: 15, fontWeight: "800", color: "#101828" },
  courseMeta: { fontSize: 12, color: "#64748B" },
  highlightCard: { gap: 6 },
  highlightRow: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  flex1: { flex: 1 },
  highlightTitle: { fontSize: 14, fontWeight: "800", color: "#101828" },
  highlightDesc: { fontSize: 12, color: "#64748B", marginTop: 2, lineHeight: 17 },
  quoteText: { fontSize: 13, color: "#334155", lineHeight: 19 },
  quoteAuthor: { fontSize: 12, fontWeight: "800", color: "#363C7A" },
  floatingGuruBtn: {
    position: "absolute",
    bottom: 14,
    right: 14,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.95)",
    borderWidth: 1,
    borderColor: "rgba(54,60,122,0.25)",
    borderRadius: 999,
    paddingLeft: 14,
    paddingRight: 8,
    paddingVertical: 6,
    shadowColor: "#363C7A",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 8,
  },
  floatingGuruLabel: { marginRight: 4 },
  floatingGuruTitle: { fontSize: 11, fontWeight: "900", color: "#363C7A" },
  floatingGuruSub: { fontSize: 9, fontWeight: "700", color: "#64748B" },
});
