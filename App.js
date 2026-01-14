import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TextInput,
  ScrollView, // <--- Thay FlatList bằng ScrollView
  StyleSheet,
} from "react-native";

const languages = [
  {
    id: "1",
    name: "C++",
    uri: "https://upload.wikimedia.org/wikipedia/commons/1/18/ISO_C%2B%2B_Logo.svg",
  },
  {
    id: "2",
    name: "C#",
    uri: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Csharp_Logo.png",
  },
  {
    id: "3",
    name: "Python",
    uri: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg",
  },
  {
    id: "4",
    name: "Java",
    uri: "https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg",
  },
  {
    id: "5",
    name: "JavaScript",
    uri: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png",
  },
  {
    id: "6",
    name: "Swift",
    uri: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Swift_logo.svg",
  },
];

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerText}>Programming Languages</Text>

      {/* Khu vực ScrollView */}
      <View style={styles.scrollContainer}>
        <ScrollView
          horizontal={true} // Kích hoạt cuộn ngang
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Render thủ công bằng vòng lặp map() */}
          {languages.map((item) => (
            <View key={item.id} style={styles.imageContainer}>
              <Image
                source={{ uri: item.uri }}
                style={styles.image}
                resizeMode="contain"
              />
            </View>
          ))}
        </ScrollView>
      </View>

      <TextInput
        style={styles.input}
        placeholder="What is your favorite programming language from the list above?"
        placeholderTextColor="#999"
        multiline={true}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 50,
    // LƯU Ý: Không dùng alignItems: 'center' ở đây để tránh lỗi không kéo được
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    alignSelf: "center", // Căn giữa tiêu đề thủ công
  },
  scrollContainer: {
    height: 300, // Chiều cao cố định cho vùng cuộn
    marginBottom: 30,
  },
  scrollContent: {
    paddingHorizontal: 10,
    // Flexbox bên trong ScrollView để căn giữa item theo chiều dọc
    alignItems: "center",
  },
  imageContainer: {
    width: 300,
    height: 300,
    backgroundColor: "#e0c095",
    marginHorizontal: 10,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000",
  },
  image: {
    width: 200,
    height: 200,
  },
  input: {
    height: 60,
    width: "90%",
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "#fff",
    fontSize: 16,
    textAlignVertical: "center",
    alignSelf: "center", // Căn giữa ô input thủ công
  },
});

export default App;
