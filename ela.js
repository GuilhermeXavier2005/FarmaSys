import { useEffect } from "react";
import { View, Text, ImageBackground } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

export default function Introducao() {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(40);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 2000 });
    translateY.value = withTiming(0, { duration: 2000 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ translateY: translateY.value }],
    };
  });

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1518199266791-5375a83190b7",
      }}
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
      blurRadius={2}
    >
      {/* camada escura */}
      <View style={{position: "absolute", width: "100%", height: "100%",backgroundColor: "rgba(0,0,0,0.45)"}}/>

      {/* texto animado */}
      <Animated.View style={animatedStyle}>
        <Text
          style={{
            color: "#fff",
            fontSize: 42,
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          Você é mesmo quem diz ser?
        </Text>

        <Text
          style={{
            color: "#fbcfe8",
            fontSize: 18,
            marginTop: 15,
            textAlign: "center",
            paddingHorizontal: 30,
          }}
        >
          Por que não responda algumas perguntas acerca do seu namoro?
        </Text>
      </Animated.View>
    //</ImageBackground>
  );
}