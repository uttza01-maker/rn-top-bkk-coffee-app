import { supabase } from "@/services/supabase";
import { CoffeeShop } from "@/types";
import { useRouter } from "expo-router"; // Import มาแล้ว
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Home() {
  const router = useRouter(); // ต้องประกาศตัวแปร router เพื่อใช้งาน
  const [shops, setShops] = useState<CoffeeShop[]>([]);

  useEffect(() => {
    const fetchShops = async () => {
      const { data, error } = await supabase
        .from("coffee_shops_tb")
        .select("*")
        .order("name", { ascending: true });

      if (error) {
        Alert.alert("คำเตือน", "พบปัญหาในการดึงข้อมูล กรุณาลองใหม่อีกครั้ง");
        return;
      }
      setShops(data as CoffeeShop[]);
    };
    fetchShops();
  }, []);

  const showListShops = ({ item }: { item: CoffeeShop }) => (
    <TouchableOpacity
      onPress={() => {
        router.push({
          pathname: "/detail", // แก้ไขคำสะกดจาก pathnname เป็น pathname
          params: {
            name: item.name, // แก้ไขจาก item.district เป็น item.name เพื่อให้ชื่อร้านตรง
            district: item.district,
            description: item.description,
            image_url: item.image_url,
            phone: item.phone,
            latitude: item.latitude,
            longitude: item.longitude,
          },
        });
      }}
      style={styles.cardSty}
    >
      <Image
        source={{ uri: item.image_url }}
        style={{ width: 100, height: 100, borderRadius: 10 }}
      />
      <View style={{ marginLeft: 10, flex: 1 }}>
        <Text style={styles.txtSty1}>{item.name}</Text>
        <Text style={styles.txtSty2}>{item.district}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={shops}
        keyExtractor={(item) => item.id.toString()}
        renderItem={showListShops}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: "#fff",
  },
  cardSty: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginVertical: 10,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#ddd",
    padding: 10,
    backgroundColor: "white",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  txtSty1: {
    fontFamily: "Kanit_700Bold",
    fontSize: 15,
    color: "#4f1c02",
  },
  txtSty2: {
    fontFamily: "Kanit_400Regular",
    color: "gray",
  },
});
