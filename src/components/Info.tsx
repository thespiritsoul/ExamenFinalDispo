import { Image, ImageSource, StyleSheet, Text, View } from "react-native";

export default function Info({
  ima,
  text,
}: {
  ima: ImageSource | undefined;
  text: String;
}) {
  return (
    <View style={styles.caja}>
      <Image style={styles.imag} source={ima}></Image>
      <Text style={styles.texto}> {text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  imag: {
    width: 20,
    height: 20,
  },

  texto: {
    fontWeight: 600,
    fontSize: 20,
    fontFamily: "Lato",
  },
  caja: {
    display: "flex",
    flexDirection: "row",
    gap: 14,
  },
});
