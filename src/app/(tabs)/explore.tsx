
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

export default function ExploreScreen() {
  const { addToCart } = useCart();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categoryList = [
    "All",
    ...categories.filter((category) => category !== "All"),
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const openProductDetails = (productId: string) => {
    router.push({
      pathname: "/product-details",
      params: { productId },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Explore Products</Text>
        <Text style={styles.subtitle}>
          Find the right water solution for your home
        </Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search products..."
        placeholderTextColor="#777777"
        value={search}
        onChangeText={setSearch}
      />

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

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Available Products</Text>
        <Text style={styles.count}>
          {filteredProducts.length} items
        </Text>
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.productList}
        columnWrapperStyle={styles.productRow}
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
        ListEmptyComponent={
          <Text style={styles.empty}>No products found.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F8FC",
  },
  header: {
    backgroundColor: "#0878C9",
    padding: 20,
    paddingTop: 25,
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#E5F3FF",
    fontSize: 13,
    marginTop: 5,
  },
  search: {
    backgroundColor: "#FFFFFF",
    margin: 15,
    padding: 14,
    borderRadius: 12,
    fontSize: 15,
    color: "#15324B",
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
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#15324B",
  },
  count: {
    color: "#667788",
  },
  productList: {
    paddingHorizontal: 10,
    paddingBottom: 25,
  },
  productRow: {
    justifyContent: "space-between",
  },
  productCard: {
    backgroundColor: "#FFFFFF",
    width: "48.5%",
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E6EDF3",
  },
  productImage: {
    height: 125,
    backgroundColor: "#F5FAFE",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  productPhoto: {
    width: "100%",
    height: "100%",
  },
  productCategory: {
    color: "#0878C9",
    fontSize: 11,
    marginTop: 9,
  },
  productName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#243B53",
    marginTop: 4,
    minHeight: 38,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0878C9",
    marginTop: 7,
  },
  detailsText: {
    fontSize: 11,
    color: "#0878C9",
    marginTop: 5,
    marginBottom: 5,
    fontWeight: "600",
  },
  addButton: {
    backgroundColor: "#0878C9",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  empty: {
    textAlign: "center",
    marginTop: 35,
    color: "#667788",
  },
});
