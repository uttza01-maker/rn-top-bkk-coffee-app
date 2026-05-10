import { useLocalSearchParams } from "expo-router";
import React from "react";
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import MapView, { Marker } from "react-native-maps";

export default function Detail() {
  // รับข้อมูลที่ส่งมาจากหน้า Home
  const params = useLocalSearchParams();

  const { name, district, description, image_url, phone, latitude, longitude } =
    params;

  // ฟังก์ชันโทร
  const callPhone = () => {
    Linking.openURL(`tel:${phone}`);
  };

  // ฟังก์ชั่นเปิด Map หรือ Google Map
  //ฟังก์ชันเปิด GoogleMap/AppleMaps
  const handleOpenMap = () => {
    // สร้าง URL สำหรับ Google Maps และ Apple Maps
    const googleMapsUrl = `https://maps.google.com/?q=${latitude},${longitude}`;
    const appleMapsUrl = `maps://maps.apple.com/?q=${params.name}&ll=${latitude},${longitude}`;

    // Try to open Google Maps, fallback to Apple Maps
    Linking.canOpenURL(googleMapsUrl)
      .then((supported) => {
        if (supported) {
          Linking.openURL(googleMapsUrl);
        } else {
          Linking.openURL(appleMapsUrl);
        }
      })
      .catch(() => {
        // Fallback to web Google Maps
        Linking.openURL(`https://maps.google.com/?q=${latitude},${longitude}`);
      });
  };

  return (
    <ScrollView style={styles.container}>
      {/* รูปภาพร้าน */}
      <Image source={{ uri: image_url as string }} style={styles.coverImage} />

      {/* ข้อมูลร้าน */}
      <View style={styles.contentContainer}>
        <Text style={styles.nameSty}>{name}</Text>

        <Text style={styles.districtSty}>📍 {district}</Text>

        <Text style={styles.descriptionSty}>{description}</Text>

        {/* ปุ่มโทร */}
        <TouchableOpacity style={styles.btnPhoneSty} onPress={callPhone}>
          <Text style={styles.phoneSty}>📞 {phone}</Text>
        </TouchableOpacity>

        {/* หัวข้อแผนที่ */}
        <Text style={[styles.nameSty, { fontSize: 15, marginTop: 25 }]}>
          แผนที่ร้าน
        </Text>

        {/* แผนที่ */}
        <MapView
          style={styles.mapSty}
          initialRegion={{
            latitude: parseFloat(latitude as string),
            longitude: parseFloat(longitude as string),
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{
              latitude: parseFloat(latitude as string),
              longitude: parseFloat(longitude as string),
            }}
            title={name as string}
            description={district as string}
            onPress={handleOpenMap}
          />
        </MapView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  coverImage: {
    width: "100%",
    height: 250,
  },

  contentContainer: {
    padding: 20,
  },

  nameSty: {
    fontFamily: "Kanit_700Bold",
    fontSize: 24,
    color: "#222",
  },

  districtSty: {
    fontFamily: "Kanit_400Regular",
    color: "#747474",
    marginTop: 5,
    fontSize: 15,
  },

  descriptionSty: {
    fontFamily: "Kanit_400Regular",
    marginTop: 20,
    fontSize: 16,
    lineHeight: 28,
    color: "#444",
  },

  btnPhoneSty: {
    marginTop: 30,
    height: 55,
    backgroundColor: "#1ba803",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5,

    elevation: 4,
  },

  phoneSty: {
    fontFamily: "Kanit_700Bold",
    fontSize: 18,
    color: "#fff",
  },

  mapSty: {
    height: 300,
    marginTop: 15,
    borderRadius: 16,
  },
});
