import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet, Alert } from "react-native";

export default function FilmesScreen() {

    const filmes = [
        {
            id: "1",
            nome: "As Branquelas",
            preco: 20,
            imagem: "https://br.web.img2.acsta.net/r_1280_720/medias/nmedia/18/35/41/47/18389293.jpg"
        },
        {
            id: "2",
            nome: "Jurassic Park",
            preco: 25,
            imagem: "https://acdn-us.mitiendanube.com/stores/004/687/740/products/pos-00817-14a150b144e05b4fd517181977119354-480-0.webp"
        }
    ];

    function adicionarCarrinho(filme: any) {
        Alert.alert("Carrinho", `${filme.nome} adicionado!`);
    }

    function agendar(filme: any) {
        Alert.alert("Agendamento", `Você agendou ${filme.nome}`);
    }

    return (
        <FlatList
            data={filmes}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
            renderItem={({ item }) => (
                <View style={styles.card}>
                    <Image source={{ uri: item.imagem }} style={styles.image} />

                    <Text style={styles.nome}>{item.nome}</Text>
                    <Text style={styles.preco}>R$ {item.preco}</Text>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => adicionarCarrinho(item)}
                    >
                        <Text style={styles.buttonText}>Adicionar ao carrinho</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.button2}
                        onPress={() => agendar(item)}
                    >
                        <Text style={styles.buttonText}>Agendar</Text>
                    </TouchableOpacity>
                </View>
            )}
        />
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#111",
        margin: 10,
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        elevation: 5
    },
    image: {
        width: 200,
        height: 300,
        borderRadius: 10
    },
    nome: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 10,
        textAlign: "center",
        color: "#fff"
    },
    preco: {
        fontSize: 16,
        color: "#4CAF50",
        marginBottom: 10,
        textAlign: "center"
    },
    button: {
        backgroundColor: "#E53935",
        padding: 10,
        borderRadius: 8,
        marginBottom: 5,
        width: "100%"
    },
    button2: {
        backgroundColor: "#1E88E5",
        padding: 10,
        borderRadius: 8,
        width: "100%"
    },
    buttonText: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "bold"
    }
});