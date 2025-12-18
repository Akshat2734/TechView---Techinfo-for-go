import React, { useState } from "react";
import { FlatList, Text, TouchableOpacity, Image } from "react-native";

type ItemData = {
    id: string;
    title: string;
    img: string;
    };

    const DATA: ItemData[] = [
    {
        id: "1",
        title: "First Item",
        img: "data:image/jpeg;base64,/9j/4AAQSkZJRgA..." // shortened for clarity
    },
    {
        id: "2",
        title: "Second Item",
        img: "data:image/jpeg;base64,/9j/4AAQSkZJRgA..."
    },
    {
        id: "3",
        title: "Third Item",
        img: "data:image/jpeg;base64,/9j/4AAQSkZJRgA..."
    },
    ];

    type ItemProps = {
    item: ItemData;
    onPress: () => void;
    isSelected: boolean;
    };

    const Item = ({ item, onPress }: ItemProps) => (
    <TouchableOpacity
        onPress={onPress}
        className="mr-4 my-2 items-center"
    >
        <Image
        source={{ uri: item.img }}
        className="w-16 h-16 rounded-full"
        />
        <Text className="text-xs font-semibold mt-1">
        {item.title}
        </Text>
    </TouchableOpacity>
    );

    const VerticalListCards = () => {
    const [selectedId, setSelectedId] = useState<string>();

    const renderItem = ({ item }: { item: ItemData }) => {
        const isSelected = item.id === selectedId;
        return (
        <Item
            item={item}
            onPress={() => setSelectedId(item.id)}
            isSelected={isSelected}
        />
        );
    };

    return (
        <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        extraData={selectedId}
        contentContainerStyle={{ paddingHorizontal: 8 }}
        />
    );
};

export default VerticalListCards;
