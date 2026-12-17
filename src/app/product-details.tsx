
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { useCart } from "../context/CartContext";
import { products } from "../data/products";

export default function ProductDetailsScreen() {
  const { productId } = useLocalSearchParams<{
    productId: string;
  }>();

  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);

  const product = products.find(
    (item) => item.id === productId
  );

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Product not found.</Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product.id);
    }

    Alert.alert(
      "Added to Cart",
      `${quantity} × ${product.name} added successfully.`,
      [
        {
          text: "Continue Shopping",
          onPress: () => router.back(),
        },
        {
          text: "View Cart",
          onPress: () => router.push("/(tabs)/cart"),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={styles.backLink}
          onPress={() => router.back()}
        >
          <Text style={styles.backLinkText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.imageContainer}>
          <Image
            source={product.image}
            style={styles.productImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.category}>
            {product.category}
          </Text>

          <Text style={styles.productName}>
            {product.name}
          </Text>

          <Text style={styles.price}>
            ₹{product.price.toLocaleString("en-IN")}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>
            Product Description
          </Text>

          <Text style={styles.description}>
            {product.description}
          </Text>

          <Text style={styles.sectionTitle}>
            Select Quantity
          </Text>

          <View style={styles.quantityContainer}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() =>
                setQuantity((previous) =>
                  Math.max(1, previous - 1)
                )
              }
            >
              <Text style={styles.quantityButtonText}>−</Text>
            </TouchableOpacity>

            <Text style={styles.quantity}>
              {quantity}
            </Text>

            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() =>
                setQuantity((previous) => previous + 1)
              }
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>
              Total Amount
            </Text>

            <Text style={styles.totalPrice}>
              ₹{(product.price * quantity).toLocaleString("en-IN")}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddToCart}
          >
            <Text style={styles.addButtonText}>
              + Add to Cart
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F8FC",
  },

  backLink: {
    padding: 16,
  },

  backLinkText: {
    color: "#0878C9",
    fontSize: 16,
    fontWeight: "bold",
  },

  imageContainer: {
    height: 280,
    backgroundColor: "#FFFFFF",
    marginHorizontal: 15,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  productImage: {
    width: "100%",
    height: "100%",
  },

  detailsContainer: {
    padding: 20,
  },

  category: {
    color: "#0878C9",
    fontSize: 13,
    fontWeight: "bold",
  },

  productName: {
    color: "#15324B",
    fontSize: 23,
    fontWeight: "bold",
    marginTop: 8,
  },

  price: {
    color: "#0878C9",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 12,
  },

  divider: {
    height: 1,
    backgroundColor: "#DCE5ED",
    marginVertical: 20,
  },

  sectionTitle: {
    color: "#15324B",
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 12,
  },

  description: {
    color: "#667788",
    fontSize: 14,
    lineHeight: 23,
  },

  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  quantityButton: {
    width: 42,
    height: 42,
    backgroundColor: "#0878C9",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  quantityButtonText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },

  quantity: {
    color: "#15324B",
    fontSize: 19,
    fontWeight: "bold",
    marginHorizontal: 25,
  },

  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#DCE5ED",
  },

  totalLabel: {
    color: "#15324B",
    fontSize: 16,
    fontWeight: "600",
  },

  totalPrice: {
    color: "#0878C9",
    fontSize: 21,
    fontWeight: "bold",
  },

  addButton: {
    backgroundColor: "#0878C9",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 22,
    marginBottom: 30,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  errorText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 18,
    color: "#15324B",
  },

  backButton: {
    backgroundColor: "#0878C9",
    padding: 12,
    margin: 20,
    borderRadius: 8,
    alignItems: "center",
  },

  backButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
