import { StyleSheet, View } from "react-native";
import Info from "./Info";

export default function Contenido() {
  return (
    <View style={styles.caja}>
      <Info
        ima={require("@/assets/images/UBI.png")}
        text={"Connaught Place, Delhi, 110001"}
      ></Info>
      <Info
        ima={require("@/assets/images/RELOJ.png")}
        text={"08-00 to 22-00 , All days of week"}
      ></Info>
      <Info
        ima={require("@/assets/images/TELE.png")}
        text={"1800-420-8400"}
      ></Info>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: {
    display: "flex",
    flexDirection: "column",
    gap: 31,
    marginLeft: 17,
    marginTop: 23,
    marginBottom: 36,
  },
});
