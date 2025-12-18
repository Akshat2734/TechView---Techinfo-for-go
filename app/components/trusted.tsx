import { Text, View } from "react-native";
import HorizonatlListNewsBar from './horizontallistnewsbar'
import HorizontalListPublishers from "./horizontallistpublishers";
import React, { useState, useMemo } from "react";

type TrustedProps = {
    selectedTag: string;
    onSelectTag: (tag: string) => void;
};

export default function Trusted({ selectedTag, onSelectTag }: TrustedProps){
    return(
        <View className="pl-5 pr-5 pb-4">
            <Text className="text-2xl font-bold">Your Favorites</Text>
            <HorizontalListPublishers />
            <HorizonatlListNewsBar 
                selectedTag={selectedTag}
                onSelectTag={onSelectTag}
            />
        </View>
    )
}