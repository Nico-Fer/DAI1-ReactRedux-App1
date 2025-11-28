import { StyleSheet, Text, View } from "react-native";

const Header = () => (
	<View style={styles.headerContainer}>
		<Text style={styles.header}>MiniBlog de Clases</Text>
	</View>
);

const styles = StyleSheet.create({
	headerContainer: {
		paddingVertical: 24,
		paddingHorizontal: 16,
		backgroundColor: "#fff",
		borderBottomWidth: 1,
		borderBottomColor: "#e0e0e0",
	},
	header: {
		fontSize: 24,
		fontWeight: "bold",
	},
});

export default Header;