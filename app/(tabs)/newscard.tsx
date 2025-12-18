import { Feather, Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    LayoutAnimation,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    UIManager,
    View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

if (
    Platform.OS === "android" &&
    UIManager.setLayoutAnimationEnabledExperimental
) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function NewsCard() {
    const [expanded, setExpanded] = useState<"left" | "neutral" | "right">(
        "neutral"
    );
    const insets = useSafeAreaInsets();

    const handlePress = (section: "left" | "neutral" | "right") => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
        setExpanded(section);
    };

    const getStyle = (section: "left" | "neutral" | "right") => ({
        paddingVertical: 10,
        paddingHorizontal: expanded === section ? 30 : 10,
        borderRadius: 8,
        marginVertical: 8,
        backgroundColor:
        expanded === section
            ? section === "left"
            ? "#fee2e2"
            : section === "right"
            ? "#dbeafe"
            : "#e5e7eb"
            : "#f9fafb",
    });

    const getTextStyle = (section: "left" | "neutral" | "right") => ({
        fontSize: expanded === section ? 20 : 15,
        fontWeight: expanded === section ? ("700" as const) : ("500" as const),
    });

    return (
        <SafeAreaView style={{ flex: 1 }}>
        {/* HEADER */}
            <View
                style={{
                    paddingTop: insets.top,
                    height: insets.top + 56,
                    justifyContent: "center",
                    alignItems: "center",
                    position: "relative",
                }}
            >
                <TouchableOpacity
                    style={{
                        position: "absolute",
                        left: 16,
                        bottom: 14,
                    }}
                >
                    <Ionicons name="arrow-back-outline" size={28} color="black" />
                </TouchableOpacity>

                <Text style={{ fontSize: 32, fontWeight: "800" }}>TechView</Text>
            </View>

        {/* MAIN CONTENT */}
            <View style={{ flex: 1, width: "100%" }}>
            {/* TABS */}
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "center",
                        marginTop: 8,
                    }}
                >
                    <TouchableOpacity onPress={() => handlePress("left")}>
                        <View style={getStyle("left")}>
                            <Text style={getTextStyle("left")}>Beginner</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handlePress("neutral")}>
                        <View style={getStyle("neutral")}>
                            <Text style={getTextStyle("neutral")}>Intermediate</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handlePress("right")}>
                        <View style={getStyle("right")}>
                            <Text style={getTextStyle("right")}>Advanced</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            {/* SCROLL AREA */}
                <View style={{ flex: 1, width: "100%" }}>
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{
                            paddingHorizontal: 16,
                            paddingBottom: insets.bottom + 80, // space for FAB
                        }}
                    >
                    <View
                        style={{
                            backgroundColor:
                            expanded === "left"
                                ? "#fee2e2"
                                : expanded === "right"
                                ? "#dbeafe"
                                : "#e5e7eb",
                            borderRadius: 12,
                            padding: 16,
                            marginTop: 12,
                        }}
                    >
                        <Text style={{ fontSize: 24, color: "#000" }}>
                            Hello World is was oiiweijbf wiubbeufib wuebfuibw uiibqeufbuqb
                            9ihhefubuqhbbe hiifhq9uiiehnfn88iqh hiief9hq8hjf 8hhdihvbuwb
                            hv9iwqbei9h biuuwbduvb hihwneiuvhbnnw 9ihhnw9uiehv 9uhweeuvbv
                            8hw9eivhv h9wuehvv 9uhi9wbev h9iweh8v 9uiw8bevu hvuiwebvv
                            iuwghbev uwebvv0 vuiwebv 9hvuwehv89whevv 9ihne9ivvh89whe89h
                            hwe9hv89wehv89h Hello World is was oiiweijbf wiubbeufib wuebfuibw uiibqeufbuqb
                            9ihhefubuqhbbe hiifhq9uiiehnfn88iqh hiief9hq8hjf 8hhdihvbuwb
                            hv9iwqbei9h biuuwbduvb hihwneiuvhbnnw 9ihhnw9uiehv 9uhweeuvbv
                            8hw9eivhv h9wuehvv 9uhi9wbev h9iweh8v 9uiw8bevu hvuiwebvv
                            iuwghbev uwebvv0 vuiwebv 9hvuwehv89whevv 9ihne9ivvh89whe89h
                            hwe9hv89wehv89h Hello World is was oiiweijbf wiubbeufib wuebfuibw uiibqeufbuqb
                            9ihhefubuqhbbe hiifhq9uiiehnfn88iqh hiief9hq8hjf 8hhdihvbuwb
                            hv9iwqbei9h biuuwbduvb hihwneiuvhbnnw 9ihhnw9uiehv 9uhweeuvbv
                            8hw9eivhv h9wuehvv 9uhi9wbev h9iweh8v 9uiw8bevu hvuiwebvv
                            iuwghbev uwebvv0 vuiwebv 9hvuwehv89whevv 9ihne9ivvh89whe89h
                            hwe9hv89wehv89h Hello World is was oiiweijbf wiubbeufib wuebfuibw uiibqeufbuqb
                            9ihhefubuqhbbe hiifhq9uiiehnfn88iqh hiief9hq8hjf 8hhdihvbuwb
                            hv9iwqbei9h biuuwbduvb hihwneiuvhbnnw 9ihhnw9uiehv 9uhweeuvbv
                            8hw9eivhv h9wuehvv 9uhi9wbev h9iweh8v 9uiw8bevu hvuiwebvv
                            iuwghbev uwebvv0 vuiwebv 9hvuwehv89whevv 9ihne9ivvh89whe89h
                            hwe9hv89wehv89h Hello World is was oiiweijbf wiubbeufib wuebfuibw uiibqeufbuqb
                            9ihhefubuqhbbe hiifhq9uiiehnfn88iqh hiief9hq8hjf 8hhdihvbuwb
                            hv9iwqbei9h biuuwbduvb hihwneiuvhbnnw 9ihhnw9uiehv 9uhweeuvbv
                            8hw9eivhv h9wuehvv 9uhi9wbev h9iweh8v 9uiw8bevu hvuiwebvv
                            iuwghbev uwebvv0 vuiwebv 9hvuwehv89whevv 9ihne9ivvh89whe89h
                            hwe9hv89wehv89h Hello World is was oiiweijbf wiubbeufib wuebfuibw uiibqeufbuqb
                            9ihhefubuqhbbe hiifhq9uiiehnfn88iqh hiief9hq8hjf 8hhdihvbuwb
                            hv9iwqbei9h biuuwbduvb hihwneiuvhbnnw 9ihhnw9uiehv 9uhweeuvbv
                            8hw9eivhv h9wuehvv 9uhi9wbev h9iweh8v 9uiw8bevu hvuiwebvv
                            iuwghbev uwebvv0 vuiwebv 9hvuwehv89whevv 9ihne9ivvh89whe89h
                            hwe9hv89wehv89h
                            </Text>
                        </View>
                    </ScrollView>
                </View>
        {/* FLOATING BUTTON */}
                <View
                    style={{
                        position: "absolute",
                        right: insets.right + 16,
                        bottom: insets.bottom + 16,
                        backgroundColor: "#bfdbfe",
                        padding: 16,
                        borderRadius: 999,
                        elevation: 6,
                    }}
                >
                    <Feather name="headphones" size={30} color="black" />
                </View>
            </View>
        </SafeAreaView>
    );
}
