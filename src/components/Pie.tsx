import { Image, StyleSheet, View } from "react-native";

export default function Pie() {
  return (
    <View style={styles.caja}>
      <Image
        style={styles.imagen}
        source={require("@/assets/images/T.png")}
      ></Image>
      <Image
        style={styles.imagen}
        source={require("@/assets/images/F.png")}
      ></Image>
      <Image
        style={styles.imagen}
        source={require("@/assets/images/I.png")}
      ></Image>
    </View>
  );
}

const styles = StyleSheet.create({
  imagen: {
    width: 32,
    height: 32,
  },
  caja: {
    display: "flex",
    flexDirection: "row",
    gap: 36,
    alignSelf: "center",
  },
});
