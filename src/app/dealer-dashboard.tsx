
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";
import { signOut } from "firebase/auth";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";

import { products } from "../data/products";
import { auth, db } from "../firebase";

type DealerOrder = {
  id: string;
  totalAmount?: number;
  status?: string;
  items?: {
    productName: string;
    quantity: number;
    subtotal: number;
  }[];
  createdAt?: any;
};

const WHOLESALE_DISCOUNT = 10;

export default function DealerDashboardScreen() {
  const [search, setSearch] = useState("");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [orders, setOrders] = useState<DealerOrder[]>([]);
  const [dealerName, setDealerName] = useState("Dealer");
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");

  const user = auth.currentUser;

  useEffect(() => {
    if (!user) {
      router.replace("/dealer-login");
      return;
    }

    let active = true;
    let unsubscribeOrders: (() => void) | undefined;

    const loadDealer = async () => {
      try {
        const userSnapshot = await getDoc(doc(db, "users", user.uid));

        if (!active) return;

        if (!userSnapshot.exists() || userSnapshot.data().role !== "dealer") {
          await signOut(auth);
          router.replace("/dealer-login");
          return;
        }

        const data = userSnapshot.data();

        setDealerName(
          data.name || data.dealerName || user.email || "Dealer"
        );

        const ordersQuery = query(
          collection(db, "orders"),
          where("customerUid", "==", user.uid)
        );

        unsubscribeOrders = onSnapshot(
          ordersQuery,
          (snapshot) => {
            const orderList = snapshot.docs.map((item) => ({
              id: item.id,
              ...item.data(),
            })) as DealerOrder[];

            orderList.sort((a, b) => {
              const dateA = a.createdAt?.toDate?.()?.getTime?.() || 0;
              const dateB = b.createdAt?.toDate?.()?.getTime?.() || 0;
              return dateB - dateA;
            });

            setOrders(orderList);
            setLoading(false);
          },
          (err) => {
            setError(err.message);
            setLoading(false);
          }
        );
      } catch (err: any) {
        setError(err.message || "Unable to load dealer account.");
        setLoading(false);
      }
    };

    loadDealer();

    return () => {
      active = false;
      if (unsubscribeOrders) unsubscribeOrders();
    };
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const wholesalePrice = (price: number) =>
    Math.round(price * (1 - WHOLESALE_DISCOUNT / 100));

  const selectedItems = products.filter(
    (product) => (quantities[product.id] || 0) > 0
  );

  const totalQuantity = selectedItems.reduce(
    (total, product) => total + quantities[product.id],
    0
  );

  const totalAmount = selectedItems.reduce((total, product) => {
    return (
      total +
      wholesalePrice(product.price) * quantities[product.id]
    );
  }, 0);

  const updateQuantity = (productId: string, change: number) => {
    setQuantities((previous) => {
      const nextQuantity = Math.max(
        0,
        (previous[productId] || 0) + change
      );

      return {
        ...previous,
        [productId]: nextQuantity,
      };
    });
  };

  const placeBulkOrder = () => {
    const currentUser = auth.currentUser;

    if (!currentUser) {
      Alert.alert("Login Required", "Please log in again.");
      router.replace("/dealer-login");
      return;
    }

    if (selectedItems.length === 0) {
      Alert.alert("Empty Order", "Please select products.");
      return;
    }

    Alert.alert(
      "Confirm Bulk Order",
      `Products: ${selectedItems.length}\nTotal quantity: ${totalQuantity}\nTotal amount: ₹${totalAmount.toLocaleString("en-IN")}`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Place Order",
          onPress: async () => {
            try {
              setPlacingOrder(true);

              const items = selectedItems.map((product) => {
                const price = wholesalePrice(product.price);
                const quantity = quantities[product.id];

                return {
                  productId: product.id,
                  productName: product.name,
                  price,
                  quantity,
                  subtotal: price * quantity,
                };
              });

              await addDoc(collection(db, "orders"), {
                customerUid: currentUser.uid,
                customerName: dealerName,
                email: currentUser.email || "",
                items,
                totalAmount,
                status: "Pending",
                orderType: "Dealer",
                createdAt: serverTimestamp(),
              });

              setQuantities({});

              Alert.alert(
                "Order Placed Successfully",
                "Your wholesale order has been submitted."
              );
            } catch (err: any) {
              Alert.alert(
                "Order Failed",
                err.message || "Please try again."
              );
            } finally {
              setPlacingOrder(false);
            }
          },
        },
      ]
    );
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/dealer-login");
    } catch (err: any) {
      Alert.alert("Logout Failed", err.message);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#087A50" />
        <Text style={styles.loadingText}>Loading Dealer Portal...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleLogout}
        >
          <Text style={styles.primaryButtonText}>Back to Login</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View style={styles.headerInfo}>
            <Text style={styles.brand}>CALIFNCO WATER</Text>
            <Text style={styles.welcome}>Welcome, {dealerName}</Text>
            <Text style={styles.headerSubtitle}>
              Dealer Wholesale Portal
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleLogout}
            style={styles.logoutButton}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Dealer Benefits</Text>
          <Text style={styles.bannerDiscount}>
            {WHOLESALE_DISCOUNT}% Wholesale Discount
          </Text>
          <Text style={styles.bannerDescription}>
            Special discounted prices for dealer orders.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Browse Products</Text>

        <TextInput
          style={styles.search}
          placeholder="Search products..."
          placeholderTextColor="#888"
          value={search}
          onChangeText={setSearch}
        />

        {filteredProducts.map((product) => {
          const quantity = quantities[product.id] || 0;
          const dealerPrice = wholesalePrice(product.price);

          return (
            <View key={product.id} style={styles.productCard}>
              <Image
                source={product.image}
                style={styles.productImage}
                resizeMode="contain"
              />

              <View style={styles.productInfo}>
                <Text style={styles.productName}>
                  {product.name}
                </Text>

                <Text style={styles.productCategory}>
                  {product.category}
                </Text>

                <Text style={styles.oldPrice}>
                  Regular: ₹{product.price}
                </Text>

                <Text style={styles.wholesalePrice}>
                  Dealer: ₹{dealerPrice}
                </Text>

                <View style={styles.quantityRow}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(product.id, -1)}
                  >
                    <Text style={styles.quantityButtonText}>−</Text>
                  </TouchableOpacity>

                  <Text style={styles.quantityText}>
                    {quantity}
                  </Text>

                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(product.id, 1)}
                  >
                    <Text style={styles.quantityButtonText}>+</Text>
                  </TouchableOpacity>
                </View>

                {quantity > 0 && (
                  <Text style={styles.subtotalText}>
                    Subtotal: ₹{(dealerPrice * quantity).toLocaleString("en-IN")}
                  </Text>
                )}
              </View>
            </View>
          );
        })}

        {filteredProducts.length === 0 && (
          <Text style={styles.emptyText}>No products found.</Text>
        )}

        <View style={styles.orderCard}>
          <Text style={styles.orderTitle}>Your Bulk Order</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Product types</Text>
            <Text style={styles.summaryValue}>
              {selectedItems.length}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Total quantity</Text>
            <Text style={styles.summaryValue}>
              {totalQuantity}
            </Text>
          </View>

          <View style={styles.totalDivider} />

          <Text style={styles.totalText}>
            Total: ₹{totalAmount.toLocaleString("en-IN")}
          </Text>

          <TouchableOpacity
            style={[
              styles.primaryButton,
              (placingOrder || selectedItems.length === 0) &&
                styles.disabledButton,
            ]}
            onPress={placeBulkOrder}
            disabled={placingOrder || selectedItems.length === 0}
          >
            {placingOrder ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.primaryButtonText}>
                Place Bulk Order
              </Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>My Dealer Orders</Text>

          {orders.length === 0 ? (
            <Text style={styles.emptyText}>No dealer orders yet.</Text>
          ) : (
            orders.map((order) => (
              <View key={order.id} style={styles.historyCard}>
                <Text style={styles.orderId}>
                  Order: {order.id.slice(0, 12)}
                </Text>

                <Text style={styles.historyText}>
                  Products: {order.items?.length || 0}
                </Text>

                <Text style={styles.historyText}>
                  Total: ₹{(order.totalAmount || 0).toLocaleString("en-IN")}
                </Text>

                <Text style={styles.status}>
                  Status: {order.status || "Pending"}
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      {selectedItems.length > 0 && (
        <View style={styles.floatingOrder}>
          <View style={styles.floatingInfo}>
            <Text style={styles.floatingCount}>
              {totalQuantity} items · {selectedItems.length} products
            </Text>

            <Text style={styles.floatingTotal}>
              ₹{totalAmount.toLocaleString("en-IN")}
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.floatingButton,
              placingOrder && styles.disabledButton,
            ]}
            onPress={placeBulkOrder}
            disabled={placingOrder}
          >
            {placingOrder ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.floatingButtonText}>
                Place Order
              </Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F7F5",
  },
  scrollContent: {
    paddingBottom: 25,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
    backgroundColor: "#F3F7F5",
  },
  loadingText: {
    marginTop: 12,
    color: "#555",
  },
  errorText: {
    color: "#D93025",
    textAlign: "center",
    marginBottom: 20,
  },
  header: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerInfo: {
    flex: 1,
  },
  brand: {
    color: "#087A50",
    fontSize: 13,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  welcome: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#183A2C",
    marginTop: 8,
  },
  headerSubtitle: {
    color: "#777",
    marginTop: 4,
  },
  logoutButton: {
    backgroundColor: "#FCE8E6",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 9,
    marginLeft: 8,
  },
  logoutText: {
    color: "#C5221F",
    fontWeight: "bold",
  },
  banner: {
    backgroundColor: "#087A50",
    margin: 16,
    padding: 20,
    borderRadius: 15,
  },
  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  bannerDiscount: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 8,
  },
  bannerDescription: {
    color: "#E0F3E9",
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#183A2C",
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 12,
  },
  search: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DCE5DF",
    borderRadius: 10,
    marginHorizontal: 16,
    marginBottom: 12,
    paddingHorizontal: 14,
    height: 48,
    color: "#222",
  },
  productCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 12,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
  },
  productImage: {
    width: 105,
    height: 115,
    backgroundColor: "#F7F9F7",
    borderRadius: 10,
  },
  productInfo: {
    flex: 1,
    marginLeft: 13,
  },
  productName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#222",
  },
  productCategory: {
    color: "#777",
    fontSize: 12,
    marginTop: 4,
  },
  oldPrice: {
    color: "#888",
    textDecorationLine: "line-through",
    fontSize: 12,
    marginTop: 7,
  },
  wholesalePrice: {
    color: "#087A50",
    fontWeight: "bold",
    fontSize: 16,
    marginTop: 3,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 9,
  },
  quantityButton: {
    width: 34,
    height: 34,
    backgroundColor: "#E4F2EA",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityButtonText: {
    color: "#087A50",
    fontSize: 21,
    fontWeight: "bold",
  },
  quantityText: {
    fontSize: 16,
    fontWeight: "bold",
    marginHorizontal: 16,
    color: "#222",
  },
  subtotalText: {
    color: "#087A50",
    fontWeight: "600",
    fontSize: 12,
    marginTop: 7,
  },
  orderCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    margin: 16,
    borderRadius: 14,
  },
  orderTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#183A2C",
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  summaryText: {
    color: "#555",
    fontSize: 14,
  },
  summaryValue: {
    color: "#222",
    fontWeight: "bold",
  },
  totalDivider: {
    height: 1,
    backgroundColor: "#DCE5DF",
    marginVertical: 10,
  },
  totalText: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#087A50",
    marginBottom: 18,
  },
  primaryButton: {
    backgroundColor: "#087A50",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 0,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
  disabledButton: {
    opacity: 0.5,
  },
  historySection: {
    marginBottom: 30,
  },
  historyCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 12,
  },
  orderId: {
    fontWeight: "bold",
    color: "#183A2C",
    marginBottom: 7,
  },
  historyText: {
    color: "#555",
    marginTop: 4,
  },
  status: {
    color: "#087A50",
    fontWeight: "bold",
    marginTop: 8,
  },
  emptyText: {
    color: "#777",
    textAlign: "center",
    padding: 20,
  },
  floatingOrder: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#DCE5DF",
    elevation: 10,
  },
  floatingInfo: {
    flex: 1,
  },
  floatingCount: {
    color: "#666666",
    fontSize: 12,
  },
  floatingTotal: {
    color: "#087A50",
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 3,
  },
  floatingButton: {
    backgroundColor: "#087A50",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 10,
    marginLeft: 10,
  },
  floatingButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
});
