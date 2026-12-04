import React, { useMemo, useState } from "react";
import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { CheckCircle2, Search, X } from "lucide-react-native";
import { GlassCard } from "../../src/components/GlassCard";
import { MOBILE_COURSES } from "../../src/lib/mobileData";

const CATEGORIES = ["ALL", "NEET", "IIT_JEE", "FOUNDATION", "CUET_CLAT", "UPSC"];

export default function MobileCoursesScreen() {
  const [cat, setCat] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<(typeof MOBILE_COURSES)[number] | null>(null);
  const [enrolledMsg, setEnrolledMsg] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return MOBILE_COURSES.filter((c) => {
      const catOk = cat === "ALL" || c.category === cat;
      const q = search.trim().toLowerCase();
      const searchOk = !q || c.title.toLowerCase().includes(q) || c.eligibility.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [cat, search]);

  return (
    <LinearGradient colors={["#EEF2FF", "#EAF5FF", "#F8FAFF"]} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Courses & Batches</Text>
          <Text style={styles.subtitle}>Authentic programs from thehindguru.com (Demo Fees)</Text>

          <GlassCard style={styles.searchCard}>
            <View style={styles.searchRow}>
              <Search color="#363C7A" size={18} />
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Search NEET, JEE, Knowledge Train..."
                placeholderTextColor="#64748B"
                style={styles.searchInput}
              />
            </View>
          </GlassCard>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            {CATEGORIES.map((c) => (
              <TouchableOpacity
                key={c}
                onPress={() => setCat(c)}
                style={[styles.chip, cat === c && styles.chipActive]}
              >
                <Text style={[styles.chipText, cat === c && styles.chipTextActive]}>
                  {c.replace("_", " ")}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {filtered.map((course) => (
            <GlassCard key={course.id} style={styles.card}>
              <View style={styles.rowBetween}>
                <Text style={styles.catBadge}>{course.category.replace("_", " ")}</Text>
                <Text style={styles.feeText}>{course.fee}</Text>
              </View>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={styles.meta}>
                {course.eligibility} • {course.duration}
              </Text>
              <Text style={styles.scholarship}>{course.scholarship}</Text>
              <TouchableOpacity
                onPress={() => {
                  setEnrolledMsg(null);
                  setSelected(course);
                }}
                style={styles.detailBtn}
              >
                <Text style={styles.detailBtnText}>View Curriculum & Demo Enroll</Text>
              </TouchableOpacity>
            </GlassCard>
          ))}
        </ScrollView>

        <Modal visible={Boolean(selected)} animationType="slide" transparent>
          <View style={styles.modalBackdrop}>
            <GlassCard style={styles.modalCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.catBadge}>{selected?.category.replace("_", " ")}</Text>
                <TouchableOpacity onPress={() => setSelected(null)}>
                  <X color="#363C7A" size={22} />
                </TouchableOpacity>
              </View>
              <Text style={styles.modalTitle}>{selected?.title}</Text>
              <Text style={styles.meta}>
                {selected?.eligibility} • {selected?.duration}
              </Text>

              <View style={styles.highlightList}>
                {selected?.highlights.map((h) => (
                  <View key={h} style={styles.highlightRow}>
                    <CheckCircle2 color="#159B72" size={16} />
                    <Text style={styles.highlightText}>{h}</Text>
                  </View>
                ))}
              </View>

              {enrolledMsg && <Text style={styles.enrolledBanner}>{enrolledMsg}</Text>}

              <TouchableOpacity
                onPress={() =>
                  setEnrolledMsg("Demo Sandbox Enrollment Activated! Check Ecosystem → Student Dashboard.")
                }
                style={styles.enrollBtn}
              >
                <Text style={styles.enrollBtnText}>Simulate Demo Enrollment ({selected?.fee})</Text>
              </TouchableOpacity>
            </GlassCard>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12, paddingBottom: 32 },
  title: { fontSize: 24, fontWeight: "900", color: "#101828" },
  subtitle: { fontSize: 12, color: "#64748B", fontWeight: "600" },
  searchCard: { borderRadius: 16 },
  searchRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  searchInput: { flex: 1, fontSize: 14, color: "#101828" },
  chips: { gap: 8, paddingVertical: 4 },
  chip: {
    backgroundColor: "rgba(255,255,255,0.85)",
    borderWidth: 1,
    borderColor: "rgba(54,60,122,0.18)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  chipActive: { backgroundColor: "#363C7A", borderColor: "#363C7A" },
  chipText: { fontSize: 12, fontWeight: "700", color: "#363C7A" },
  chipTextActive: { color: "#FFFFFF" },
  card: { gap: 6 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  catBadge: { fontSize: 11, fontWeight: "800", color: "#363C7A" },
  feeText: { fontSize: 13, fontWeight: "800", color: "#159B72" },
  courseTitle: { fontSize: 16, fontWeight: "800", color: "#101828" },
  meta: { fontSize: 12, color: "#64748B" },
  scholarship: { fontSize: 11, fontWeight: "700", color: "#363C7A" },
  detailBtn: {
    marginTop: 6,
    backgroundColor: "#363C7A",
    paddingVertical: 11,
    borderRadius: 12,
    alignItems: "center",
  },
  detailBtnText: { color: "#FFFFFF", fontSize: 12, fontWeight: "800" },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(16,24,40,0.55)",
    justifyContent: "center",
    padding: 18,
  },
  modalCard: { backgroundColor: "#FFFFFF", gap: 10 },
  modalTitle: { fontSize: 20, fontWeight: "900", color: "#101828" },
  highlightList: { gap: 8, marginVertical: 6 },
  highlightRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  highlightText: { fontSize: 13, color: "#334155", fontWeight: "600" },
  enrolledBanner: {
    backgroundColor: "#ECFDF5",
    color: "#065F46",
    padding: 10,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: "700",
  },
  enrollBtn: {
    backgroundColor: "#FFD447",
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: "center",
  },
  enrollBtnText: { color: "#363C7A", fontWeight: "900", fontSize: 13 },
});
