import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";

export default function HomeScreen({ navigation }: any) {

    return (
        <ScrollView style={styles.container}>

            {/* 🎬 Título */}
            <Text style={styles.title}>🎬 CineControl</Text>

            {/* 🎥 Banner */}
            <Image
                source={{ uri: "https://atribunarj.com.br/uploads/FILES/destacadas/02-05-2025-cinema.jpg" }}
                style={styles.banner}
            />

            {/* 🎟️ Destaque */}
            <Text style={styles.section}>🔥 Em destaque</Text>

            {/* 🎬 Filme 1 */}
            <View style={styles.card}>
                <Image
                    source={{ uri: "https://img.elo7.com.br/product/zoom/2677A9D/big-poster-filme-homem-aranha-de-volta-ao-lar-lo11-90x60-cm-geek.jpg" }}
                    style={styles.image}
                />
                <Text style={styles.nome}>Homem-Aranha</Text>
                <Text style={styles.preco}>R$ 20</Text>
            </View>

            {/* 🎬 Filme 2 */}
            <View style={styles.card}>
                <Image
                    source={{ uri: "https://oregional.com.br/media/blog/e693dc00583c991e88617b6c8fb69f8c.jpg" }}
                    style={styles.image}
                />
                <Text style={styles.nome}>Velozes e Furiosos</Text>
                <Text style={styles.preco}>R$ 25</Text>
            </View>

            {/* 🎬 Botão ver filmes */}
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("Filmes")}
            >
                <Text style={styles.buttonText}>Ver todos os filmes</Text>
            </TouchableOpacity>

            {/* 🛒 Botão carrinho */}
            <TouchableOpacity
                style={styles.button2}
                onPress={() => alert("Carrinho em breve")}
            >
                <Text style={styles.buttonText}>Ir para o carrinho</Text>
            </TouchableOpacity>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000",
        padding: 15
    },
    title: {
        fontSize: 28,
        color: "#fff",
        textAlign: "center",
        marginBottom: 15,
        fontWeight: "bold"
    },
    banner: {
        width: "100%",
        height: 200,
        borderRadius: 10,
        marginBottom: 20
    },
    section: {
        color: "#fff",
        fontSize: 20,
        marginBottom: 10
    },

    // 🎬 CARD CENTRALIZADO
    card: {
        backgroundColor: "#111",
        padding: 10,
        borderRadius: 10,
        marginBottom: 15,
        alignItems: "center",
        elevation: 5
    },

    // 🎥 IMAGEM ESTILO CARTAZ
    image: {
        width: 200,
        height: 300,
        borderRadius: 10
    },

    nome: {
        color: "#fff",
        fontSize: 16,
        marginTop: 5,
        textAlign: "center"
    },
    preco: {
        color: "#4CAF50",
        fontSize: 14,
        marginBottom: 5,
        textAlign: "center"
    },

    button: {
        backgroundColor: "#E53935",
        padding: 15,
        borderRadius: 10,
        marginTop: 10
    },
    button2: {
        backgroundColor: "#1E88E5",
        padding: 15,
        borderRadius: 10,
        marginTop: 10,
        marginBottom: 30
    },
    buttonText: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "bold"
    }
});