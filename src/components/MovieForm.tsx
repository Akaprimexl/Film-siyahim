import { useState } from "react";
import { Keyboard, StyleSheet, Text, TextInput, View } from "react-native";
import AppButton from "@/components/AppButton";
import SurfaceCard from "@/components/SurfaceCard";

type MovieFormProps = {
  onAdd: (title: string) => boolean;
};

export default function MovieForm({ onAdd }: MovieFormProps) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  function submit() {
    const cleanTitle = title.trim().replace(/\s+/g, " ");
    if (!cleanTitle) {
      setMessage("Əlavə etmək üçün film adını yaz.");
      return;
    }
    if (!onAdd(cleanTitle)) {
      setMessage("Bu film siyahıda artıq var.");
      return;
    }
    setTitle("");
    setMessage("");
    Keyboard.dismiss();
  }

  return (
    <SurfaceCard style={styles.card}>
      <View style={styles.heading}>
        <View>
          <Text style={styles.title}>Yeni film</Text>
          <Text style={styles.hint}>Siyahına əlavə et</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>+</Text>
        </View>
      </View>
      <View style={styles.row}>
        <TextInput
          accessibilityLabel="Film adı"
          value={title}
          onChangeText={(value) => {
            setTitle(value);
            if (message) setMessage("");
          }}
          onSubmitEditing={submit}
          placeholder="Məsələn, Interstellar"
          placeholderTextColor="#A1AAA2"
          returnKeyType="done"
          style={styles.input}
          maxLength={70}
        />
        <AppButton title="Əlavə et" icon="add" onPress={submit} compact />
      </View>
      <Text style={[styles.message, message ? styles.error : null]}>
        {message || "Film adını yaz və siyahıya əlavə et."}
      </Text>
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  card: { padding: 17, gap: 14 },
  heading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  title: { color: "#20352A", fontSize: 16, fontWeight: "800" },
  hint: { marginTop: 3, color: "#929B93", fontSize: 11 },
  badge: { width: 36, height: 36, borderRadius: 13, backgroundColor: "#E8F1E9", alignItems: "center", justifyContent: "center" },
  badgeText: { color: "#2E654E", fontSize: 22, lineHeight: 25, fontWeight: "500" },
  row: { flexDirection: "row", alignItems: "center", gap: 9 },
  input: { flex: 1, minWidth: 0, height: 48, backgroundColor: "#F7F8F5", borderRadius: 15, borderWidth: 1, borderColor: "#ECEFE9", paddingHorizontal: 13, color: "#20352A", fontSize: 13 },
  message: { color: "#9AA29B", fontSize: 10, minHeight: 14 },
  error: { color: "#B84C43", fontWeight: "700" },
});
