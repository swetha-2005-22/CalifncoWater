
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { router } from "expo-router";
import {
    signInWithEmailAndPassword,
    signOut,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebase";

export default function DealerLoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleDealerLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing Details", "Enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const result = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      const uid = result.user.uid;

      console.log("SIGNED-IN UID:", uid);

      const userRef = doc(db, "users", uid);
      const userSnapshot = await getDoc(userRef);

      console.log("DOCUMENT EXISTS:", userSnapshot.exists());
      console.log("DEALER DATA:", userSnapshot.data());

      if (!userSnapshot.exists()) {
        await signOut(auth);

        Alert.alert(
          "Dealer Profile Missing",
          "No users document was found for this account. UID: " + uid
        );
        return;
      }

      const role = userSnapshot.data()?.role;

      if (role !== "dealer") {
        await signOut(auth);

        Alert.alert(
          "Access Denied",
          "The role found in Firestore is: " + String(role)
        );
        return;
      }

      Alert.alert("Welcome", "Dealer login successful!");

      router.replace("/dealer-dashboard" as any);

    } catch (error: any) {
      console.log("DEALER LOGIN ERROR:", error);

      Alert.alert(
        "Login Failed",
        error.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>‹ Back</Text>
          </TouchableOpacity>

          <View style={styles.logoContainer}>
            <Text style={styles.logo}>C</Text>
          </View>

          <Text style={styles.title}>Dealer Portal</Text>
          <Text style={styles.subtitle}>Welcome to Califnco Water</Text>

          <View style={styles.card}>
            <Text style={styles.heading}>Dealer Login</Text>

            <Text style={styles.label}>Email Address</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <Text style={styles.label}>Password</Text>

            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />

              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
              >
                <Text style={styles.showText}>
                  {showPassword ? "Hide" : "Show"}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleDealerLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.loginButtonText}>
                  Login as Dealer
                </Text>
              )}
            </TouchableOpacity>

            <Text style={styles.note}>
              Dealer accounts are approved by the administrator.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F2F7F5" },
  scrollContent: { flexGrow: 1, padding: 22, justifyContent: "center" },
  backButton: { marginBottom: 25 },
  backText: { fontSize: 17, color: "#087A50", fontWeight: "600" },
  logoContainer: {
    width: 75, height: 75, borderRadius: 22,
    backgroundColor: "#087A50", justifyContent: "center",
    alignItems: "center", alignSelf: "center", marginBottom: 18,
  },
  logo: { fontSize: 42, fontWeight: "bold", color: "#FFFFFF" },
  title: { fontSize: 27, fontWeight: "bold", color: "#153B2D", textAlign: "center" },
  subtitle: { fontSize: 15, color: "#777777", textAlign: "center", marginTop: 7, marginBottom: 30 },
  card: { backgroundColor: "#FFFFFF", padding: 22, borderRadius: 18, elevation: 3 },
  heading: { fontSize: 21, fontWeight: "bold", color: "#153B2D", marginBottom: 25 },
  label: { fontSize: 14, fontWeight: "600", color: "#333333", marginBottom: 8 },
  input: {
    height: 52, borderWidth: 1, borderColor: "#D8E2DD",
    borderRadius: 10, paddingHorizontal: 14, fontSize: 15,
    color: "#222222", marginBottom: 20,
  },
  passwordContainer: {
    height: 52, borderWidth: 1, borderColor: "#D8E2DD",
    borderRadius: 10, flexDirection: "row", alignItems: "center",
    paddingHorizontal: 14, marginBottom: 25,
  },
  passwordInput: { flex: 1, fontSize: 15, color: "#222222" },
  showText: { color: "#087A50", fontWeight: "600" },
  loginButton: {
    height: 52, backgroundColor: "#087A50", borderRadius: 10,
    justifyContent: "center", alignItems: "center",
  },
  loginButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
  note: { fontSize: 12, color: "#777777", textAlign: "center", marginTop: 18 },
});
