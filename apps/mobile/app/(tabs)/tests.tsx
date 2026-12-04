import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Clock } from "lucide-react-native";
import { GlassCard } from "../../src/components/GlassCard";
import { MOBILE_MOCK_TEST } from "../../src/lib/mobileData";

export default function MobileTestsScreen() {
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(MOBILE_MOCK_TEST.durationSeconds);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!started || submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitted]);

  const current = MOBILE_MOCK_TEST.questions[idx]!;
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  let score = 0;
  let correct = 0;
  MOBILE_MOCK_TEST.questions.forEach((q) => {
    const a = answers[q.id];
    if (!a) return;
    if (a === q.correct) {
      correct++;
      score += 4;
    } else {
      score -= 1;
    }
  });

  return (
    <LinearGradient colors={["#EEF2FF", "#EAF5FF", "#F8FAFF"]} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Test Series Engine</Text>
          <Text style={styles.subtitle}>NTA Pattern (+4 / -1) • Demo Question Bank</Text>

          {!started ? (
            <GlassCard dark style={styles.card}>
              <Text style={styles.badge}>DEMO MOCK TEST</Text>
              <Text style={styles.testTitle}>{MOBILE_MOCK_TEST.title}</Text>
              <Text style={styles.whiteDesc}>
                • 3 High-Yield Questions (Biology, Physics, Chemistry){"\n"}
                • 5-Minute Countdown Timer{"\n"}
                • Instant Explanations after Submission
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setStarted(true);
                  setSubmitted(false);
                  setAnswers({});
                  setIdx(0);
                  setSecondsLeft(MOBILE_MOCK_TEST.durationSeconds);
                }}
                style={styles.goldBtn}
              >
                <Text style={styles.goldBtnText}>Start Timed Exam</Text>
              </TouchableOpacity>
            </GlassCard>
          ) : submitted ? (
            <View style={{ gap: 12 }}>
              <GlassCard dark style={styles.card}>
                <Text style={styles.badge}>EXAM RESULT SUMMARY</Text>
                <Text style={styles.scoreHero}>Score: {score} / 12</Text>
                <Text style={styles.whiteDesc}>
                  Correct: {correct} of {MOBILE_MOCK_TEST.questions.length}
                </Text>
                <TouchableOpacity onPress={() => setStarted(false)} style={styles.goldBtn}>
                  <Text style={styles.goldBtnText}>Retake Demo Test</Text>
                </TouchableOpacity>
              </GlassCard>

              {MOBILE_MOCK_TEST.questions.map((q, i) => (
                <GlassCard key={q.id} style={styles.card}>
                  <Text style={styles.subjectTag}>
                    Q{i + 1} • {q.subject}
                  </Text>
                  <Text style={styles.prompt}>{q.prompt}</Text>
                  <Text style={styles.explain}>Explanation: {q.explanation}</Text>
                </GlassCard>
              ))}
            </View>
          ) : (
            <GlassCard style={styles.card}>
              <View style={styles.rowBetween}>
                <Text style={styles.subjectTag}>
                  Q{idx + 1}/{MOBILE_MOCK_TEST.questions.length} • {current.subject}
                </Text>
                <View style={styles.timerPill}>
                  <Clock color="#FFD447" size={14} />
                  <Text style={styles.timerText}>
                    {mm}:{ss}
                  </Text>
                </View>
              </View>

              <Text style={styles.prompt}>{current.prompt}</Text>

              <View style={{ gap: 8 }}>
                {current.options.map((opt) => {
                  const active = answers[current.id] === opt.id;
                  return (
                    <TouchableOpacity
                      key={opt.id}
                      onPress={() => setAnswers((prev) => ({ ...prev, [current.id]: opt.id }))}
                      style={[styles.optionBtn, active && styles.optionBtnActive]}
                    >
                      <Text style={[styles.optionText, active && styles.optionTextActive]}>
                        {opt.id.toUpperCase()}. {opt.text}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <View style={styles.navRow}>
                <TouchableOpacity
                  disabled={idx === 0}
                  onPress={() => setIdx((i) => Math.max(0, i - 1))}
                  style={styles.navBtn}
                >
                  <Text style={styles.navBtnText}>Previous</Text>
                </TouchableOpacity>
                {idx < MOBILE_MOCK_TEST.questions.length - 1 ? (
                  <TouchableOpacity
                    onPress={() => setIdx((i) => i + 1)}
                    style={[styles.navBtn, styles.navPrimary]}
                  >
                    <Text style={styles.navPrimaryText}>Next</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    onPress={() => setSubmitted(true)}
                    style={[styles.navBtn, { backgroundColor: "#FFD447" }]}
                  >
                    <Text style={[styles.navBtnText, { color: "#363C7A" }]}>Submit Test</Text>
                  </TouchableOpacity>
                )}
              </View>
            </GlassCard>
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12, paddingBottom: 32 },
  title: { fontSize: 24, fontWeight: "900", color: "#101828" },
  subtitle: { fontSize: 12, color: "#64748B", fontWeight: "600" },
  card: { gap: 12 },
  badge: { color: "#FFD447", fontSize: 11, fontWeight: "800" },
  testTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "900" },
  scoreHero: { color: "#FFD447", fontSize: 28, fontWeight: "900" },
  whiteDesc: { color: "rgba(255,255,255,0.88)", fontSize: 13, lineHeight: 20 },
  goldBtn: {
    backgroundColor: "#FFD447",
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 4,
  },
  goldBtnText: { color: "#363C7A", fontWeight: "900", fontSize: 14 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  subjectTag: { fontSize: 12, fontWeight: "800", color: "#363C7A" },
  timerPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#363C7A",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  timerText: { color: "#FFD447", fontWeight: "800", fontSize: 12 },
  prompt: { fontSize: 16, fontWeight: "700", color: "#101828", lineHeight: 22 },
  optionBtn: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "rgba(54,60,122,0.18)",
    padding: 13,
    borderRadius: 14,
  },
  optionBtnActive: { backgroundColor: "#363C7A", borderColor: "#363C7A" },
  optionText: { fontSize: 14, fontWeight: "600", color: "#101828" },
  optionTextActive: { color: "#FFFFFF", fontWeight: "700" },
  navRow: { flexDirection: "row", gap: 10, marginTop: 6 },
  navBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(54,60,122,0.25)",
    alignItems: "center",
  },
  navBtnText: { fontSize: 13, fontWeight: "800", color: "#363C7A" },
  navPrimary: { backgroundColor: "#363C7A", borderColor: "#363C7A" },
  navPrimaryText: { fontSize: 13, fontWeight: "800", color: "#FFFFFF" },
  explain: {
    backgroundColor: "#EAF5FF",
    padding: 10,
    borderRadius: 12,
    fontSize: 12,
    color: "#1E293B",
  },
});
