
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";

import { useCart } from "../context/CartContext";
import { auth, db } from "../firebase";
import { signInAnonymously } from "firebase/auth";
import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

export default function CheckoutScreen() {
  const { cartItems, clearCart } = useCart();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [loading, setLoading] = useState(false);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    if (!name.trim() || !mobile.trim() || !email.trim() ||
        !address.trim() || !city.trim() || !pincode.trim()) {
      Alert.alert("Missing Details", "Please fill in all the fields.");
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      Alert.alert("Invalid Mobile", "Enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Alert.alert("Invalid Email", "Enter a valid email address.");
      return;
    }

    if (!/^[0-9]{6}$/.test(pincode)) {
      Alert.alert("Invalid PIN Code", "Enter a valid 6-digit PIN code.");
      return;
    }

    if (cartItems.length === 0) {
      Alert.alert("Empty Cart", "Please add products before checkout.");
      return;
    }

    try {
      setLoading(true);

      // Sign in anonymously if the customer is not signed in.
      let user = auth.currentUser;

      if (!user) {
        const result = await signInAnonymously(auth);
        user = result.user;
      }

      // Prepare order information.
      const orderData = {
        customerUid: user.uid,
        customerName: name.trim(),
        mobile: mobile.trim(),
        email: email.trim(),
        address: address.trim(),
        city: city.trim(),
        pincode: pincode.trim(),

        items: cartItems.map((item) => ({
          productId: item.id,
          productName: item.name,
          price: item.price,
          quantity: item.quantity,
          subtotal: item.price * item.quantity,
        })),

        totalAmount: total,
        status: "Pending",
        createdAt: serverTimestamp(),
      };

      // Save the order in Firestore.
      const orderRef = await addDoc(
        collection(db, "orders"),
        orderData
      );

      // Clear cart only after successful saving.
      clearCart();

      Alert.alert(
        "Order Placed Successfully!",
        `Your order ID is:\n${orderRef.id}`
      );

    } catch (error: any) {
      console.error("Order error:", error);

      Alert.alert(
        "Order Failed",
        error?.message || "Unable to place your order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Checkout</Text>
        <Text style={styles.subtitle}>Delivery Information</Text>

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Mobile Number</Text>
        <TextInput
          style={styles.input}
          placeholder="10-digit mobile number"
          keyboardType="phone-pad"
          maxLength={10}
          value={mobile}
          onChangeText={setMobile}
        />

        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Delivery Address</Text>
        <TextInput
          style={[styles.input, styles.addressInput]}
          placeholder="House number, street and area"
          multiline
          value={address}
          onChangeText={setAddress}
        />

        <Text style={styles.label}>City</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your city"
          value={city}
          onChangeText={setCity}
        />

        <Text style={styles.label}>PIN Code</Text>
        <TextInput
          style={styles.input}
          placeholder="6-digit PIN code"
          keyboardType="number-pad"
          maxLength={6}
          value={pincode}
          onChangeText={setPincode}
        />

        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Order Summary</Text>

          {cartItems.map((item) => (
            <View key={item.id} style={styles.summaryRow}>
              <Text style={styles.productName}>
                {item.name} × {item.quantity}
              </Text>
              <Text style={styles.price}>
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </Text>
            </View>
          ))}

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalPrice}>
              ₹{total.toLocaleString("en-IN")}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={placeOrder}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Place Order</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F8FC",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#123B66",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 18,
    color: "#333",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 7,
    marginTop: 12,
    color: "#333",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DCE3EA",
    borderRadius: 10,
    padding: 13,
    fontSize: 15,
  },
  addressInput: {
    height: 85,
    textAlignVertical: "top",
  },
  summary: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    marginTop: 25,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#123B66",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    gap: 10,
  },
  productName: {
    flex: 1,
    fontSize: 14,
    color: "#444",
  },
  price: {
    fontSize: 14,
    fontWeight: "600",
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: "#DDD",
    paddingTop: 14,
    marginTop: 5,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  totalLabel: {
    fontSize: 17,
    fontWeight: "bold",
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#087A50",
  },
  button: {
    backgroundColor: "#087A50",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 22,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
});
