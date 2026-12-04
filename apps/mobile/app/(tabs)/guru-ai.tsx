import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Send } from "lucide-react-native";
import { AnimatedGuruAi2D } from "../../src/components/AnimatedScholar2D";
import { GlassCard } from "../../src/components/GlassCard";
import { mobileApi } from "../../src/lib/mobileData";

const PROMPTS = [
  "Explain Newton's Laws simply",
  "7-day NEET revision plan",
  "Carbocation stability rule",
];

export default function MobileGuruAiScreen() {
  const [subject, setSubject] = useState("Physics");
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<Array<{ id: string; role: "user" | "assistant"; content: string }>>([
    {
      id: "init",
      role: "assistant",
      content: "Hi! I'm Guru AI (Demo Mode). Ask any Physics, Chemistry, Biology or Math doubt!",
    },
  ]);

  async function sendPrompt(text?: string) {
    const prompt = (text ?? input).trim();
    if (!prompt || thinking) return;
    setInput("");
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", content: prompt }]);
    setThinking(true);

    try {
      const res = await mobileApi.guruAi.ask({ subject, prompt });
      const last = res.data.messages[res.data.messages.length - 1];
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: last?.content || "Demo reply ready." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: `[Demo Mode • ${subject}] Focus on NCERT fundamentals for "${prompt}", write down the governing equation, and solve 5 timed PYQs!`,
        },
      ]);
    } finally {
      setThinking(false);
    }
  }

  return (
    <LinearGradient colors={["#EEF2FF", "#EAF5FF", "#F8FAFF"]} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1, padding: 16, gap: 10 }}>
        <GlassCard style={styles.topCard}>
          <View style={styles.topRow}>
            <AnimatedGuruAi2D thinking={thinking} />
            <View style={{ flex: 1 }}>
              <Text style={styles.badge}>DEMO ADAPTER</Text>
              <Text style={styles.title}>Guru AI 24/7 Tutor</Text>
              <View style={styles.subjectRow}>
                {["Physics", "Chemistry", "Biology", "Maths"].map((s) => (
                  <TouchableOpacity
                    key={s}
                    onPress={() => setSubject(s)}
                    style={[styles.subChip, subject === s && styles.subChipActive]}
                  >
                    <Text style={[styles.subChipText, subject === s && styles.subChipTextActive]}>
                      {s}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </GlassCard>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ maxHeight: 38 }}>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {PROMPTS.map((p) => (
              <TouchableOpacity key={p} onPress={() => void sendPrompt(p)} style={styles.promptPill}>
                <Text style={styles.promptPillText}>{p}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ gap: 10, paddingVertical: 6 }}>
          {messages.map((m) => (
            <View
              key={m.id}
              style={[styles.bubble, m.role === "user" ? styles.userBubble : styles.aiBubble]}
            >
              <Text style={m.role === "user" ? styles.userText : styles.aiText}>{m.content}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.inputRow}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type your academic doubt..."
            placeholderTextColor="#64748B"
            style={styles.input}
          />
          <TouchableOpacity onPress={() => void sendPrompt()} style={styles.sendBtn}>
            <Send color="#FFD447" size={18} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  topCard: { padding: 0 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  badge: { fontSize: 10, fontWeight: "800", color: "#363C7A" },
  title: { fontSize: 19, fontWeight: "900", color: "#101828" },
  subjectRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 6 },
  subChip: {
    backgroundColor: "rgba(54,60,122,0.1)",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  subChipActive: { backgroundColor: "#363C7A" },
  subChipText: { fontSize: 11, fontWeight: "700", color: "#363C7A" },
  subChipTextActive: { color: "#FFFFFF" },
  promptPill: {
    backgroundColor: "#FFFFFF",
    borderColor: "rgba(54,60,122,0.2)",
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  promptPillText: { fontSize: 12, fontWeight: "700", color: "#363C7A" },
  bubble: { maxWidth: "86%", padding: 13, borderRadius: 18 },
  userBubble: { alignSelf: "flex-end", backgroundColor: "#363C7A" },
  aiBubble: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(54,60,122,0.14)",
  },
  userText: { color: "#FFFFFF", fontSize: 13, lineHeight: 19 },
  aiText: { color: "#101828", fontSize: 13, lineHeight: 19 },
  inputRow: { flexDirection: "row", gap: 8, alignItems: "center" },
  input: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderColor: "rgba(54,60,122,0.22)",
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
  },
  sendBtn: {
    backgroundColor: "#363C7A",
    padding: 13,
    borderRadius: 14,
  },
});
