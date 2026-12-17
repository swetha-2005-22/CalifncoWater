
import { useRouter } from "expo-router";
import {
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useCart } from "../../context/CartContext";

export default function CartScreen() {
  const router = useRouter();

  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>My Cart</Text>

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyText}>Your cart is empty</Text>
          <Text style={styles.emptySubtext}>
            Add some products to get started.
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>
                    {item.name}
                  </Text>

                  <Text style={styles.productPrice}>
                    ₹{item.price.toLocaleString("en-IN")}
                  </Text>
                </View>

                <View style={styles.bottomRow}>
                  <View style={styles.quantityContainer}>
                    {/* Decrease quantity */}
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() =>
                        updateQuantity(item.id, -1)
                      }
                      activeOpacity={0.6}
                    >
                      <Text style={styles.quantityButtonText}>
                        −
                      </Text>
                    </TouchableOpacity>

                    <Text style={styles.quantity}>
                      {item.quantity}
                    </Text>

                    {/* Increase quantity */}
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() =>
                        updateQuantity(item.id, 1)
                      }
                      activeOpacity={0.6}
                    >
                      <Text style={styles.quantityButtonText}>
                        +
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.subtotal}>
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </Text>

                  <TouchableOpacity
                    onPress={() => removeFromCart(item.id)}
                    activeOpacity={0.6}
                  >
                    <Text style={styles.removeText}>
                      Remove
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />

          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>
                Total Amount
              </Text>

              <Text style={styles.totalPrice}>
                ₹{total.toLocaleString("en-IN")}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.checkoutButton}
              onPress={() => router.push("/checkout")}
              activeOpacity={0.8}
            >
              <Text style={styles.checkoutButtonText}>
                Proceed to Checkout
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.clearButton}
              onPress={() =>
                Alert.alert(
                  "Clear Cart",
                  "Are you sure you want to remove all products?",
                  [
                    {
                      text: "Cancel",
                      style: "cancel",
                    },
                    {
                      text: "Clear",
                      onPress: clearCart,
                      style: "destructive",
                    },
                  ]
                )
              }
            >
              <Text style={styles.clearButtonText}>
                Clear Cart
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F8FC",
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#123B66",
    padding: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyIcon: {
    fontSize: 55,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  emptySubtext: {
    fontSize: 14,
    color: "#777",
    marginTop: 8,
  },
  list: {
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  productInfo: {
    marginBottom: 15,
  },
  productName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222",
  },
  productPrice: {
    fontSize: 15,
    color: "#087A50",
    marginTop: 5,
    fontWeight: "600",
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 8,
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  quantityButton: {
    backgroundColor: "#E5EEF8",
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityButtonText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#123B66",
  },
  quantity: {
    fontSize: 16,
    fontWeight: "bold",
  },
  subtotal: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
  removeText: {
    color: "#D32F2F",
    fontSize: 13,
    fontWeight: "600",
  },
  footer: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderTopWidth: 1,
    borderTopColor: "#E5E5E5",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "bold",
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#087A50",
  },
  checkoutButton: {
    backgroundColor: "#087A50",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  checkoutButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  clearButton: {
    alignItems: "center",
    padding: 12,
    marginTop: 5,
  },
  clearButtonText: {
    color: "#D32F2F",
    fontWeight: "600",
  },
});
