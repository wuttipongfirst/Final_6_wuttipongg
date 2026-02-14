import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { useState } from 'react';
import { Button, FlatList, Image, StyleSheet, Text, View } from 'react-native';


type Item = {
    id: string;
    title: string;
    image: string;
};

export default function IndexScreen() {
    const [data, setData] = useState<Item[]>([]);

    // โหลดข้อมูลนะจร๊ะ
    const loadData = async () => {
        const json = await AsyncStorage.getItem('items');
        if (json) {
            setData(JSON.parse(json));
        }
    };

    // ลบข้อมูล
    const deleteItem = async (id: string) => {
        const newData = data.filter(item => item.id !== id);
        setData(newData);
        await AsyncStorage.setItem('items', JSON.stringify(newData));
    };

    useFocusEffect(() => {
        loadData();
    },);

   return (
        <View style={style2.container} >
            <Text style={style2.header}>
                การ์ดจอ , การ์ดจอที่สนใจ
            </Text>

            <FlatList
                data={data}
                keyExtractor={(item) => item.id}
                 showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <View style={style2.card}>
                        <Text style={style2.title}>{item.title}</Text>

                        <Image
                            source={{ uri: item.image }}
                            style={style2.image}
                        />
                        <View style={style2.deleteButton}>

                            <Button
                                title="ลบ"
                                onPress={() => deleteItem(item.id)}
                            />
                        </View>
                    </View>
                )}
            />
        </View>
    );
} 


const styles = StyleSheet.create({
    myStyle: {
        marginBottom: 20,
    },
});
const style2 = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#FDC3A1',
    },
    header: {
        fontSize: 22,
        fontWeight: 'bold',
        color: 'hsl(0, 0.00%, 0.00%)',
        marginBottom: 16,
        textAlign:'center'

    },
    card: {
        backgroundColor: '#FF9644',
        borderRadius: 14,
        padding: 10,
        marginBottom: 20,
        borderWidth: 2.5,
        borderColor: '#000000',

    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000000',
        marginBottom: 8,
    },
    image: {
        width: '100%',
        height: 220,
        borderRadius: 10,
        marginBottom: 12,
        borderWidth: 2,
    },
    deleteButton: {
        borderWidth: 2,
        borderColor: '#000000',
        borderRadius: 5,
        color: '#C3110C'
    },
});           