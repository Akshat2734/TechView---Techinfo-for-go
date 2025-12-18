import React, { useState, useMemo, useRef } from "react";
import { Text, View, FlatList, Modal, Alert, Pressable, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, EvilIcons } from "@expo/vector-icons";
import Trusted from "../components/trusted";
import Cards from "../components/cards";
import newsData from "../../assets/json/newsData.json";

export default function Index() {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const listRef = useRef<FlatList<any> | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const filteredData = useMemo(
    () =>
      selectedTag === "All"
        ? newsData
        : newsData.filter((item) => item.newstag === selectedTag),
    [selectedTag]
  );

  const handleSelectTag = (tag: string) => {
    setSelectedTag(tag);

    if (tag !== "All" && listRef.current) {
      listRef.current.scrollToOffset({ offset: 0, animated: true });
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right", "bottom"]}>
      
      {/* HEADER */}
      <View className="px-5 pt-2 pb-4 flex-row items-center justify-between">
        <Text className="text-4xl font-bold">TechView</Text>
        <View className="flex-row items-center gap-x-4">
          <Ionicons name="search-outline" size={28} color="black" onPress={() => setModalVisible(true)} />
        </View>
      </View>

      {/* TAG / TRUSTED SECTION */}
      <View className="mb-2">
        <Trusted selectedTag={selectedTag} onSelectTag={handleSelectTag} />
      </View>

      {/* LIST SECTION */}
      <View className="flex-1 bg-gray-200">
        <FlatList
          ref={listRef}
          data={filteredData}
          keyExtractor={(_, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          initialNumToRender={3}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingBottom: 20,
            paddingTop: 12,
          }}
          renderItem={({ item }) => (
            <View className="mb-4">
              <Cards
                publisersname={item.publisersname}
                date={item.date}
                newstitle={item.newstitle}
                newspara={item.newspara}
                newstag={item.newstag}
                img={item.img}
              />
            </View>
          )}
        />
      </View>

    </SafeAreaView>
  );
}
