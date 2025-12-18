import { Ionicons } from "@expo/vector-icons";
import { Text, View, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ButtonTab(){
    return(
        <SafeAreaView>
            <View className="flex-row relative items-center justify-center h-16">
                <Ionicons name="arrow-back-outline" size={28} color="black" className="absolute left-0 -mt-2"/>
                <Text className="text-4xl font-extrabold mb-4 text-center">
                    TechView
                </Text> 
            </View>
            <View className="w-full max-w-md"> 
                <View className="h-12 bg-gray-100 rounded-xl justify-center px-3 shadow-md"> 
                    <TextInput placeholder="Search" className="h-10 text-base" returnKeyType="search" editable={true} /> 
                </View> 
            </View> 
        </SafeAreaView>
    )
}