import Ionicons from "@expo/vector-icons/Ionicons"
import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { router, useLocalSearchParams } from 'expo-router'

const DetailNote = () => {
  const params = useLocalSearchParams()
  return (
    <View style={{marginLeft:"10"}}>
      <View style={{flexDirection: "row", padding: 10, justifyContent:"space-between", width:"100%", marginTop: "30"}}>
      <TouchableOpacity onPress={()=> router.replace("/")}>
        <Ionicons name="arrow-back" size={20}/>
      </TouchableOpacity>
      <Text>DetailNote</Text>
      </View>
      <Text>{params.id}</Text>
      <Text>{params.content}</Text>
    </View >
  )
}

export default DetailNote