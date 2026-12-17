
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useCart } from "../../context/CartContext";
import { categories, products } from "../../data/products";

export default function HomeScreen() {
  const { addToCart, cartItems } = useCart();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categoryList = [
    "All",
    ...categories.filter((category) => category !== "All"),
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const openProductDetails = (productId: string) => {
    router.push({
      pathname: "/product-details",
      params: { productId },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.brandContainer}>
          <Text style={styles.logo}>Califnco Water</Text>
          <Text style={styles.subtitle}>
            Pure Water. Better Living.
          </Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.ordersButton}
            onPress={() => router.push("/order-history")}
          >
            <Text style={styles.ordersButtonText}>My Orders</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dealerButton}
            onPress={() => router.push("/dealer-login")}
          >
            <Text style={styles.dealerButtonText}>Dealer</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cartButton}
            onPress={() => router.push("/(tabs)/cart")}
          >
            <Text style={styles.cartIcon}>🛒</Text>
            <Text style={styles.cartCount}>{cartCount}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* SEARCH */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          placeholderTextColor="#888888"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* CATEGORIES */}
      <Text style={styles.sectionTitle}>Categories</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryList}
        contentContainerStyle={styles.categoryContent}
      >
        {categoryList.map((category) => {
          const isSelected = selectedCategory === category;

          return (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                isSelected && styles.selectedCategory,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  isSelected && styles.selectedCategoryText,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* PRODUCTS HEADER */}
      <View style={styles.productHeader}>
        <Text style={styles.sectionTitle}>Our Products</Text>
        <Text style={styles.productCount}>
          {filteredProducts.length} products
        </Text>
      </View>

      {/* PRODUCTS */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.productList}
        columnWrapperStyle={styles.productRow}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No products found.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => openProductDetails(item.id)}
            >
              <View style={styles.productImage}>
                <Image
                  source={item.image}
                  style={styles.productPhoto}
                  resizeMode="contain"
                />
              </View>

              <Text style={styles.productCategory}>
                {item.category}
              </Text>

              <Text style={styles.productName} numberOfLines={2}>
                {item.name}
              </Text>

              <Text style={styles.price}>
                ₹{item.price.toLocaleString("en-IN")}
              </Text>

              <Text style={styles.detailsText}>
                View Details →
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.addButton}
              onPress={() => addToCart(item.id)}
            >
              <Text style={styles.addButtonText}>+ Add to Cart</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F9FC",
  },

  header: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  brandContainer: {
    flexShrink: 1,
  },

  logo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#087A50",
  },

  subtitle: {
    fontSize: 10,
    color: "#667788",
    marginTop: 3,
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  ordersButton: {
    backgroundColor: "#E2F3EB",
    paddingHorizontal: 8,
    paddingVertical: 10,
    borderRadius: 9,
  },

  ordersButtonText: {
    color: "#087A50",
    fontSize: 10,
    fontWeight: "bold",
  },

  dealerButton: {
    backgroundColor: "#087A50",
    paddingHorizontal: 9,
    paddingVertical: 10,
    borderRadius: 9,
  },

  dealerButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "bold",
  },

  cartButton: {
    backgroundColor: "#E2F3EB",
    paddingHorizontal: 9,
    paddingVertical: 8,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
  },

  cartIcon: {
    fontSize: 19,
  },

  cartCount: {
    color: "#087A50",
    fontWeight: "bold",
    marginLeft: 4,
    fontSize: 12,
  },

  searchContainer: {
    marginHorizontal: 15,
    marginBottom: 17,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: "#E0E8EF",
  },

  searchIcon: {
    fontSize: 17,
    marginRight: 9,
  },

  searchInput: {
    flex: 1,
    color: "#15324B",
    fontSize: 14,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#15324B",
    marginLeft: 16,
    marginBottom: 8,
  },

  categoryList: {
    height: 70,
    flexGrow: 0,
    flexShrink: 0,
  },

  categoryContent: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: "center",
  },

  categoryButton: {
    minHeight: 46,
    paddingHorizontal: 18,
    paddingVertical: 11,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#D0DCE8",
    justifyContent: "center",
    alignItems: "center",
  },

  selectedCategory: {
    backgroundColor: "#DCEEFF",
    borderColor: "#0878C9",
  },

  categoryText: {
    color: "#15324B",
    fontSize: 14,
    fontWeight: "bold",
    includeFontPadding: true,
    lineHeight: 20,
    textAlignVertical: "center",
  },

  selectedCategoryText: {
    color: "#15324B",
  },

  productHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 17,
    marginTop: 8,
  },

  productCount: {
    color: "#718096",
    fontSize: 12,
  },

  productList: {
    paddingHorizontal: 10,
    paddingBottom: 25,
  },

  productRow: {
    justifyContent: "space-between",
  },

  productCard: {
    width: "48.5%",
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    padding: 10,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: "#E6EDF3",
  },

  productImage: {
    height: 125,
    width: "100%",
    backgroundColor: "#F8FAFC",
    borderRadius: 9,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  productPhoto: {
    width: "100%",
    height: "100%",
  },

  productCategory: {
    fontSize: 11,
    color: "#087A50",
    marginTop: 9,
    fontWeight: "600",
  },

  productName: {
    fontSize: 13,
    color: "#15324B",
    fontWeight: "bold",
    marginTop: 4,
    minHeight: 35,
  },

  price: {
    fontSize: 16,
    color: "#087A50",
    fontWeight: "bold",
    marginTop: 7,
  },

  detailsText: {
    fontSize: 11,
    color: "#0878C9",
    marginTop: 5,
    marginBottom: 8,
    fontWeight: "600",
  },

  addButton: {
    backgroundColor: "#087A50",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },

  emptyText: {
    textAlign: "center",
    color: "#718096",
    marginTop: 30,
    fontSize: 14,
  },
});
