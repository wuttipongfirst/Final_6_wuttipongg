import { View, Text, TextInput, Button, Alert } from 'react-native';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ExploreScreen() {
    const [title, setTitle] = useState('');
    const [image, setImage] = useState('');

    const addItem = async () => {
        if (!title || !image) {
            Alert.alert('กรุณากรอกข้อมูลให้ครบ');
            return;
}        

        const json = await AsyncStorage.getItem('items');
        const items = json ? JSON.parse(json) : [];

        const newItem = {
           
            id: Date.now().toString(),
            title,
            image,
        };

        const newItems = [...items, newItem];
        await AsyncStorage.setItem('items', JSON.stringify(newItems));

        setTitle('');
        setImage('');
        Alert.alert('เพิ่มข้อมูลเรียบร้อย');
    };

    return (
        <View style={{ padding: 12, flex: 1, backgroundColor: '#FDC3A1' }}>
            <Text style={{ fontSize: 25, marginBottom: 10, color: 'hsl(0, 0.00%, 0.00%)', fontFamily: 'Arial' }}>
                เพิ่มข้อมูล
            </Text>
            <View style={{ backgroundColor: '#FFCE99', padding: 12, borderRadius: 10 }}>

                <Text>ชื่อ</Text>
                <TextInput
                    value={title}
                    onChangeText={setTitle}
                    placeholder="กรอกชื่อ GPU"
                    style={{
                        borderWidth: 1,
                        marginBottom: 10,
                        padding: 8,
                        backgroundColor: '#FFCE99',
                    }}
                />
                <Text>ลิงก์รูป</Text>
                <TextInput
                    value={image}
                    onChangeText={setImage}
                    placeholder="https://..."
                    style={{
                        borderWidth: 1,
                        marginBottom: 10,
                        padding: 8,
                    }}
                />
                <Button title="บันทึก" onPress={addItem} />
            </View>
        </View>






    );
}
