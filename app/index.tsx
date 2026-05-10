import { useRouter } from "expo-router";
import React, { useEffect } from "react"; // นำเข้า useEffect ให้ถูกต้อง
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();

  // หน่วงเวลา 3 วินาทีเพื่อแสดง Splash Screen ก่อนไปหน้า home
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/home");
    }, 3000);

    // ล้างค่า timer เมื่อ Component ถูกปิดลง เพื่อป้องกัน Memory Leak
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.container}>
      {/* แสดงรูปกาแฟ */}
      <Image
        source={require("@/assets/images/coffeeshop.png")}
        style={styles.imgSty}
      />

      {/* ชื่อแอป */}
      <Text style={styles.txtSty1}>TOP BKK COFFEE</Text>

      {/* ข้อความทั่วไป */}
      <Text style={styles.txtSty2}>ที่สุดของร้านกาแฟในกรุงเทพฯ</Text>

      {/* สัญลักษณ์โหลด */}
      <ActivityIndicator
        size="large"
        color="#4f1c02"
        style={{ marginTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff", // เพิ่มสีพื้นหลังสีขาว
  },
  imgSty: {
    width: 150,
    height: 150,
  },
  txtSty1: {
    fontFamily: "Kanit_700Bold",
    fontSize: 30,
    marginTop: 20,
    color: "#4f1c02",
  },
  txtSty2: {
    fontFamily: "Kanit_400Regular",
    color: "#747474",
    fontSize: 16, // ปรับขนาดให้เหมาะสม
  },
});
