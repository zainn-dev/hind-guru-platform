import React, { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Bookmark, Heart, MapPin, MessageCircle, Play, Share2, Video } from "lucide-react-native";
import { GlassCard } from "../../src/components/GlassCard";
import { HIND_GURU_SITE_DATA, MOBILE_SHORTS } from "../../src/lib/mobileData";

type Section = "DASHBOARD" | "REELS" | "GALLERY" | "FACULTY" | "CONNECT_MEET" | "ABOUT";

const MOBILE_PHOTOS = [
  { id: "mp-1", title: "Campus & Director", uri: "https://thehindguru.com/images/about/about.jpg" },
  { id: "mp-2", title: "NEET-UG Medical", uri: "https://thehindguru.com/images/neet.jpg" },
  { id: "mp-3", title: "IIT-JEE Mains & Adv", uri: "https://thehindguru.com/images/iit-jee.jpg" },
  { id: "mp-4", title: "Achievements", uri: "https://thehindguru.com/images/achievement-cover.jpg" },
];

export default function MobileEcosystemScreen() {
  const [section, setSection] = useState<Section>("REELS");
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);

  return (
    <LinearGradient colors={["#EEF2FF", "#EAF5FF", "#F8FAFF"]} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Hind Guru Ecosystem</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
            {[
              ["REELS", "Insta Reels"],
              ["GALLERY", "Photo Gallery"],
              ["DASHBOARD", "Student Hub"],
              ["FACULTY", "Our Gurus"],
              ["CONNECT_MEET", "Connect & Meet"],
              ["ABOUT", "Campuses"],
            ].map(([key, label]) => (
              <TouchableOpacity
                key={key}
                onPress={() => setSection(key as Section)}
                style={[styles.tabBtn, section === key && styles.tabBtnActive]}
              >
                <Text style={[styles.tabText, section === key && styles.tabTextActive]}>{label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {section === "DASHBOARD" && (
            <View style={{ gap: 12 }}>
              <GlassCard dark style={{ gap: 6 }}>
                <Text style={styles.goldTag}>STUDENT DASHBOARD (DEMO)</Text>
                <Text style={styles.whiteTitle}>Aarav Sharma • Target NEET</Text>
                <Text style={styles.whiteSub}>12-Day Learning Streak • 88% Mock Accuracy</Text>
              </GlassCard>
              <GlassCard style={{ gap: 6 }}>
                <Text style={styles.cardHeading}>Enrolled Course Progress</Text>
                <Text style={styles.cardBody}>NEET-UG One Year Program — 1 of 3 Modules Complete</Text>
                <View style={styles.progressTrack}>
                  <View style={styles.progressFill} />
                </View>
              </GlassCard>
            </View>
          )}

          {section === "REELS" && (
            <View style={{ gap: 14 }}>
              <Text style={styles.cardMeta}>Swipe through vertical Insta Reels-style concept hacks</Text>
              {MOBILE_SHORTS.map((s) => {
                const liked = likedIds.includes(s.id);
                const saved = savedIds.includes(s.id);
                return (
                  <GlassCard key={s.id} dark style={{ gap: 12, minHeight: 340, justifyContent: "space-between" }}>
                    <View style={styles.rowBetween}>
                      <Text style={styles.goldTag}>REELS • {s.subject.toUpperCase()}</Text>
                      <Play color="#FFD447" size={20} />
                    </View>
                    <View style={styles.reelCenterBox}>
                      <Text style={styles.reelFormula}>{s.title}</Text>
                      <Text style={styles.whiteSub}>{s.faculty}</Text>
                    </View>
                    <View style={styles.rowBetween}>
                      <View style={{ flexDirection: "row", gap: 16 }}>
                        <TouchableOpacity
                          onPress={() =>
                            setLikedIds((prev) => (liked ? prev.filter((id) => id !== s.id) : [...prev, s.id]))
                          }
                          style={styles.likeRow}
                        >
                          <Heart color={liked ? "#FB7185" : "#FFD447"} size={18} />
                          <Text style={styles.goldTag}>{s.likes + (liked ? 1 : 0)}</Text>
                        </TouchableOpacity>
                        <View style={styles.likeRow}>
                          <MessageCircle color="#FFFFFF" size={18} />
                          <Text style={styles.whiteSub}>14</Text>
                        </View>
                        <TouchableOpacity
                          onPress={() =>
                            setSavedIds((prev) => (saved ? prev.filter((id) => id !== s.id) : [...prev, s.id]))
                          }
                          style={styles.likeRow}
                        >
                          <Bookmark color={saved ? "#FFD447" : "#FFFFFF"} size={18} />
                        </TouchableOpacity>
                      </View>
                      <Share2 color="#FFFFFF" size={18} />
                    </View>
                  </GlassCard>
                );
              })}
            </View>
          )}

          {section === "GALLERY" && (
            <View style={{ gap: 12 }}>
              {MOBILE_PHOTOS.map((p) => (
                <GlassCard key={p.id} style={{ gap: 8 }}>
                  <Image source={{ uri: p.uri }} style={styles.galleryImg} resizeMode="cover" />
                  <Text style={styles.cardHeading}>{p.title}</Text>
                  <Text style={styles.cardMeta}>Official visual from thehindguru.com</Text>
                </GlassCard>
              ))}
            </View>
          )}

          {section === "FACULTY" && (
            <View style={{ gap: 10 }}>
              {HIND_GURU_SITE_DATA.faculty.map((f) => (
                <GlassCard key={f.id} style={{ gap: 4 }}>
                  <Text style={styles.goldDarkTag}>
                    {f.subject} • {f.experienceYears}+ Yrs Exp
                  </Text>
                  <Text style={styles.cardHeading}>{f.name}</Text>
                  <Text style={styles.cardMeta}>{f.qualification}</Text>
                  <Text style={styles.cardBody}>{f.bio}</Text>
                </GlassCard>
              ))}
            </View>
          )}

          {section === "CONNECT_MEET" && (
            <View style={{ gap: 12 }}>
              <GlassCard style={{ gap: 8 }}>
                <Text style={styles.cardHeading}>Guru Quick Meet (Demo Video Adapter)</Text>
                <Text style={styles.cardBody}>
                  Reserve a 20-minute 1-on-1 doubt session with Mr. Zameer Ahmad (Physics) — tomorrow at 4:30 PM.
                </Text>
                {bookedSlot && <Text style={styles.successBanner}>{bookedSlot}</Text>}
                <TouchableOpacity
                  onPress={() => setBookedSlot("Confirmed Slot! Demo Meeting Room: HGA-MEET-4920")}
                  style={styles.primaryBtn}
                >
                  <Video color="#FFD447" size={16} />
                  <Text style={styles.primaryBtnText}>Book 1-on-1 Slot</Text>
                </TouchableOpacity>
              </GlassCard>
            </View>
          )}

          {section === "ABOUT" && (
            <View style={{ gap: 12 }}>
              <GlassCard style={{ gap: 6 }}>
                <Text style={styles.cardHeading}>Our Vision & Mission</Text>
                <Text style={styles.cardBody}>{HIND_GURU_SITE_DATA.about.vision}</Text>
                <Text style={styles.cardBody}>{HIND_GURU_SITE_DATA.about.mission}</Text>
              </GlassCard>
              <GlassCard style={{ gap: 8 }}>
                <Text style={styles.cardHeading}>Head Office & Campuses</Text>
                <View style={styles.rowStart}>
                  <MapPin color="#363C7A" size={16} />
                  <Text style={[styles.cardBody, { flex: 1 }]}>
                    {HIND_GURU_SITE_DATA.contact.headOffice.address}
                  </Text>
                </View>
                {HIND_GURU_SITE_DATA.contact.branches.map((b) => (
                  <Text key={b.title} style={styles.cardMeta}>
                    • {b.title}: {b.address}
                  </Text>
                ))}
              </GlassCard>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12, paddingBottom: 32 },
  title: { fontSize: 24, fontWeight: "900", color: "#101828" },
  tabs: { gap: 8, paddingVertical: 4 },
  tabBtn: {
    backgroundColor: "rgba(255,255,255,0.85)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(54,60,122,0.18)",
  },
  tabBtnActive: { backgroundColor: "#363C7A", borderColor: "#363C7A" },
  tabText: { fontSize: 12, fontWeight: "700", color: "#363C7A" },
  tabTextActive: { color: "#FFFFFF" },
  goldTag: { fontSize: 11, fontWeight: "800", color: "#FFD447" },
  goldDarkTag: { fontSize: 11, fontWeight: "800", color: "#363C7A" },
  whiteTitle: { fontSize: 18, fontWeight: "900", color: "#FFFFFF" },
  whiteSub: { fontSize: 12, color: "rgba(255,255,255,0.82)" },
  cardHeading: { fontSize: 16, fontWeight: "800", color: "#101828" },
  cardMeta: { fontSize: 12, fontWeight: "600", color: "#363C7A" },
  cardBody: { fontSize: 13, color: "#475569", lineHeight: 19 },
  progressTrack: { height: 8, borderRadius: 4, backgroundColor: "#E2E8F0", overflow: "hidden", marginTop: 4 },
  progressFill: { width: "42%", height: "100%", backgroundColor: "#363C7A" },
  reelCenterBox: {
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: 20,
    padding: 18,
    gap: 6,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  reelFormula: { fontSize: 18, fontWeight: "900", color: "#FFFFFF" },
  galleryImg: { width: "100%", height: 170, borderRadius: 16, backgroundColor: "#363C7A" },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  rowStart: { flexDirection: "row", gap: 6, alignItems: "flex-start" },
  likeRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4 },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#363C7A",
    paddingVertical: 12,
    borderRadius: 12,
  },
  primaryBtnText: { color: "#FFFFFF", fontSize: 13, fontWeight: "800" },
  successBanner: {
    backgroundColor: "#ECFDF5",
    color: "#065F46",
    padding: 10,
    borderRadius: 10,
    fontSize: 12,
    fontWeight: "700",
  },
});
