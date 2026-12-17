
import { router } from "expo-router";
import {
    collection,
    onSnapshot,
    orderBy,
    query,
    Timestamp,
    where,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { auth, db } from "../firebase";

type OrderItem = {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  subtotal: number;
};

type Order = {
  id: string;
  customerName?: string;
  items?: OrderItem[];
  totalAmount?: number;
  status?: string;
  createdAt?: Timestamp | null;
};

export default function OrderHistoryScreen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const user = auth.currentUser;

    if (!user) {
      setError("Please log in to view your orders.");
      setLoading(false);
      return;
    }

    const ordersQuery = query(
      collection(db, "orders"),
      where("customerUid", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      ordersQuery,
      (snapshot) => {
        const orderList: Order[] = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        })) as Order[];

        setOrders(orderList);
        setLoading(false);
        setError("");
      },
      (err) => {
        console.log("Order history error:", err.message);
        setError(err.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const formatDate = (date?: Timestamp | null) => {
    if (!date) return "Date unavailable";

    return date.toDate().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "Delivered":
        return "#087A50";
      case "Cancelled":
        return "#D93025";
      case "Shipped":
        return "#0878C9";
      case "Processing":
        return "#B7791F";
      case "Confirmed":
        return "#0878C9";
      default:
        return "#777777";
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹ Back</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>My Orders</Text>

        <Text style={styles.subtitle}>
          Track and manage your purchases
        </Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#087A50" />
          <Text style={styles.loadingText}>
            Loading your orders...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : orders.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyIcon}>📦</Text>
          <Text style={styles.emptyTitle}>No Orders Yet</Text>
          <Text style={styles.emptyText}>
            Your previous orders will appear here.
          </Text>

          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => router.replace("/(tabs)")}
          >
            <Text style={styles.shopButtonText}>
              Start Shopping
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.orderList}
        >
          <Text style={styles.totalOrders}>
            {orders.length} {orders.length === 1 ? "Order" : "Orders"}
          </Text>

          {orders.map((order) => (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <View>
                  <Text style={styles.orderLabel}>ORDER ID</Text>
                  <Text style={styles.orderId}>
                    {order.id}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor: getStatusColor(order.status),
                    },
                  ]}
                >
                  <Text style={styles.statusText}>
                    {order.status || "Pending"}
                  </Text>
                </View>
              </View>

              <Text style={styles.orderDate}>
                Ordered on: {formatDate(order.createdAt)}
              </Text>

              <View style={styles.divider} />

              <Text style={styles.itemsHeading}>
                Products
              </Text>

              {order.items?.map((item, index) => (
                <View
                  key={`${order.id}-${item.productId}-${index}`}
                  style={styles.itemRow}
                >
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName}>
                      {item.productName}
                    </Text>
                    <Text style={styles.itemQuantity}>
                      Qty: {item.quantity}
                    </Text>
                  </View>

                  <Text style={styles.itemPrice}>
                    ₹{item.subtotal.toLocaleString("en-IN")}
                  </Text>
                </View>
              ))}

              <View style={styles.divider} />

              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>
                  Total Amount
                </Text>

                <Text style={styles.totalPrice}>
                  ₹{(order.totalAmount || 0).toLocaleString("en-IN")}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F8FC",
  },
  header: {
    backgroundColor: "#087A50",
    padding: 20,
    paddingTop: 15,
  },
  backButton: {
    color: "#FFFFFF",
    fontSize: 16,
    marginBottom: 12,
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#E2F3EB",
    fontSize: 13,
    marginTop: 5,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  loadingText: {
    color: "#667788",
    marginTop: 12,
  },
  errorText: {
    color: "#D93025",
    textAlign: "center",
  },
  emptyIcon: {
    fontSize: 55,
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#15324B",
  },
  emptyText: {
    fontSize: 14,
    color: "#667788",
    marginTop: 8,
    textAlign: "center",
  },
  shopButton: {
    backgroundColor: "#087A50",
    paddingHorizontal: 25,
    paddingVertical: 13,
    borderRadius: 9,
    marginTop: 20,
  },
  shopButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  orderList: {
    padding: 15,
    paddingBottom: 30,
  },
  totalOrders: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#15324B",
    marginBottom: 12,
  },
  orderCard: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 13,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#E3EAF0",
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderLabel: {
    fontSize: 10,
    color: "#8795A1",
    fontWeight: "bold",
  },
  orderId: {
    fontSize: 12,
    color: "#15324B",
    fontWeight: "bold",
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },
  statusText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "bold",
  },
  orderDate: {
    color: "#667788",
    fontSize: 12,
    marginTop: 12,
  },
  divider: {
    height: 1,
    backgroundColor: "#E8EDF2",
    marginVertical: 13,
  },
  itemsHeading: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#15324B",
    marginBottom: 10,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  itemInfo: {
    flex: 1,
    paddingRight: 10,
  },
  itemName: {
    fontSize: 13,
    color: "#243B53",
    fontWeight: "600",
  },
  itemQuantity: {
    fontSize: 11,
    color: "#8795A1",
    marginTop: 4,
  },
  itemPrice: {
    fontSize: 13,
    color: "#15324B",
    fontWeight: "600",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 14,
    color: "#15324B",
    fontWeight: "bold",
  },
  totalPrice: {
    fontSize: 18,
    color: "#087A50",
    fontWeight: "bold",
  },
});
