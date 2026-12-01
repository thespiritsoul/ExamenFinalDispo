import Contenido from "@/components/Contenido";
import InfoBar from "@/components/InfoBar";
import Pie from "@/components/Pie";
import { Image, StyleSheet, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.caja}>
      <InfoBar></InfoBar>
      <Image
        style={styles.imagen}
        source={require("@/assets/images/IMAGEN.png")}
      ></Image>
      <Contenido></Contenido>
      <Pie></Pie>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: {
    display: "flex",
    flexDirection: "column",
    // justifyContent: "center",
    // alignItems: "center",
    height: 1000,
    paddingTop: 75,
    backgroundColor: "#ffffff",
  },
  imagen: {},
});
