import { View, Text, Image } from "react-native"
import { Entypo, EvilIcons, Feather, Ionicons } from '@expo/vector-icons';

type CardProps={
    img: string,
    publisersname: string;
    date: string;
    newstitle: string;
    newspara: string;
    newstag: string;
}

export default function Cards(props: CardProps){
    const { img, publisersname, date, newstitle, newspara, newstag } = props;

    return(
        <View >
            <Image className="w-[384px] h-60 rounded-t-xl" source={{uri: img}}/>
            <View className="pl-6 pt-2">
                <View className="flex-row items-center gap-x-2">
                    <Text className="text-blue-800 font-bold">
                        {publisersname}
                    </Text>
                    <Text>
                        <Entypo name="dot-single" size={20} color="black"/>
                    </Text>
                    <Text>
                        {date}
                    </Text>
                </View>
            </View>
            <View>
                <Text className="mr-6 ml-6 text-3xl font-extrabold pt-1">
                    {newstitle}
                </Text>
            </View>
            <View>
                <Text className="mr-6 ml-6 text-lg pt-2">
                    {newspara}
                </Text>
            </View>
            <View className="ml-6 flex-row items-center pt-2 pb-4 justify-between">
                <View className="flex-row items-center">
                    <Ionicons name="bookmark-outline" size={20} color="black" className="pr-6"/>
                    <EvilIcons name="share-google" size={28} color="black"/>
                </View>
                <Text className="place-content-end mr-6 bg-blue-100 pr-2 pl-2 pt-1 pb-1 rounded-full text-blue-600 font-semibold">{newstag}</Text>
            </View>
        </View>
    )
}