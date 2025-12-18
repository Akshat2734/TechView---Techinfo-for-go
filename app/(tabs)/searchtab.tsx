import React from "react"
import { View, Text, TouchableOpacity, TextInput } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function Search(){
    return(
        <SafeAreaView>
            <View style={{ width: "100%", alignItems: "center", justifyContent: "center" }} className="size-11/12"> 
                <Text className="text-4xl font-extrabold mb-4 text-center">
                    TechView
                </Text> 
                <View className="w-full max-w-md"> 
                    <View className="h-12 bg-gray-100 rounded-xl justify-center px-3 shadow-md"> 
                        <TextInput placeholder="Search" className="h-10 text-base" returnKeyType="search" editable={true} /> 
                    </View> 
                </View> 
                <Text className="text-lg text-blue-600 mt-10 -mb-12">Continue to the App</Text>
            </View>
        </SafeAreaView>
    )
}