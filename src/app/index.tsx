import Contenido from "@/components/Contenido";
import { StyleSheet, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.caja}>
      <Contenido></Contenido>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: {
    display: "flex",
    flexDirection: "column",
    // justifyContent: "center",
    // alignItems: "center",
    height: 600,
    marginTop: 90,
  },
});
