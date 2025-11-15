import React from "react";  
import { View,Text,TouchableOpacity,Alert } from "react-native";
import styles from './Card.style';

const Card = props => {
    return(
    <View style={styles.stylee}>
      <View style={styles.style_container}>
        <Text style={styles.title}>{props.tittle}</Text>
        <Text style={styles.body}>{props.text}</Text>
      </View>
      <TouchableOpacity 
      style={styles.button} 
      onPress={()=> Alert.alert("Merhaba " + props.tittle)}>
      <Text style={styles.button_tittle}>I LIKED</Text>
      </TouchableOpacity>
    </View>
    );
};

export default Card;