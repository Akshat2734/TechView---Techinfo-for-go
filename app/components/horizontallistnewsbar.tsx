
import React, { useState } from "react";
import { FlatList, Text, TouchableOpacity, Touchable } from "react-native";

type ItemData = {
    id: string;
    title: string;
    };

    const DATA: ItemData[] = [
    { id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba", title: "All" },
    { id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63", title: "Politics" },
    { id: "58694a0f-3da1-471f-bd96-145571e29d72", title: "Technology" },
    { id: "58694a0f-3da1-471f-bd96-145581e29d72", title: "Sports" },
    { id: "58694a0f-3da1-471f-bd96-125571e29d72", title: "Business" },
    { id: "58694a0f-3da1-471f-bd96-125571e21d72", title: "World" },
    { id: "58694a0f-3da1-471f-bd96-105571e21d72", title: "Health" },
    { id: "58694a0f-3da1-491f-bd96-105571e21d72", title: "Science" },
    ];

    type ItemProps = {
    item: ItemData;
    onPress: () => void;
    isSelected: boolean;
    };

    const Item = ({ item, onPress, isSelected }: ItemProps) => {
        const bgClass = isSelected ? "bg-blue-400" : "bg-blue-100"
        const textclass = isSelected ? "text-white" : "text-black"
        return (
            <TouchableOpacity
                onPress={onPress}
                className={`mr-4 py-2 ${bgClass} px-6 rounded-full`}
            >
                <Text className={`text-lg ${textclass}`}>{item.title}</Text>
            </TouchableOpacity>
        )
    };

    type BarProps = {
        selectedTag: string;
        onSelectTag: (tag: string) => void;
    }

    const HorizonatlListNewsBar = ({ selectedTag, onSelectTag }: BarProps) => {

    const renderItem = ({ item }: { item: ItemData }) => {
        const isSelected = item.title === selectedTag;
        return (
        <Item
            item={item}
            onPress={() => onSelectTag(item.title)}
            isSelected={isSelected}
        />
        );
    };

    return (
        <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        horizontal
        />
    );
};

export default HorizonatlListNewsBar;
