import { Image, StyleSheet, Text, View } from "react-native";

export default function InfoBar() {
  return (
    <View style={styles.caja}>
      <View style={styles.cont}>
        <Image
          style={styles.imagen}
          source={require("@/assets/images/FLECHA.png")}
        ></Image>
      </View>
      <Text style={styles.texto}>Contact Us</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  imagen: {
    width: 6.666666507720947,
    height: 11.666666984558105,
  },
  cont: {
    display: "flex",
    width: 20,
    height: 20,
    backgroundColor: "#AD6CF5",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  texto: {
    fontFamily: "Lato",
    fontWeight: 800,
    fontSize: 20,
    width: 241,
    textAlign: "center",
  },
  caja: {
    display: "flex",
    flexDirection: "row",
    gap: 23,
    marginLeft: 24,
  },
});
