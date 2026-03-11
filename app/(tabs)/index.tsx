import React, { useState } from "react";
import { Button, Image, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

function Tarjeta({ titulo, descripcion }: { titulo: string; descripcion: string }) {
  return(
    <View style={styles.tarjeta}>
      <Text style={styles.tituloTarjeta}>{titulo}</Text>
      <Text>{descripcion}</Text>
    </View>
  );
}

function Badge({ texto }: { texto: string }) {
  return(
    <View style={styles.badge}>
      <Text style={styles.badgeTexto}>{texto}</Text>
    </View>
  );
}

export default function HomeScreen(){

  const [estado, setEstado] = useState("Disponible");

  return(

    <ScrollView style={styles.container}>

      <Image
        source={require("../../assets/images/react-logo.png")}
        style={styles.imagen}
      />

      <Text style={styles.titulo}>Mi Aplicación</Text>

      <Text style={styles.subtitulo}>
        Ejercicio React Native
      </Text>

      <Text style={styles.estado}>
        Estado: {estado}
      </Text>

      <Button
        title="Cambiar Estado"
        onPress={()=>setEstado("Ocupado")}
      />

      <TextInput placeholder="Nombre" style={styles.input}/>
      <TextInput placeholder="Apellido" style={styles.input}/>
      <TextInput placeholder="Correo" keyboardType="email-address" style={styles.input}/>

      <Tarjeta
        titulo="Tarjeta 1"
        descripcion="Información importante"
      />

      <Tarjeta
        titulo="Tarjeta 2"
        descripcion="Otra información"
      />

      <View style={styles.badges}>
        <Badge texto="Activo"/>
        <Badge texto="Nuevo"/>
        <Badge texto="Premium"/>
      </View>

    </ScrollView>

  );
}

const styles = StyleSheet.create({

container:{
padding:20
},

imagen:{
width:150,
height:150,
alignSelf:"center",
marginBottom:20
},

titulo:{
fontSize:24,
fontWeight:"bold",
textAlign:"center"
},

subtitulo:{
textAlign:"center",
marginBottom:20
},

estado:{
textAlign:"center",
marginBottom:10
},

input:{
borderWidth:1,
padding:10,
marginTop:10
},

tarjeta:{
borderWidth:1,
padding:15,
marginTop:15,
borderRadius:10
},

tituloTarjeta:{
fontWeight:"bold",
marginBottom:5
},

badges:{
flexDirection:"row",
justifyContent:"space-around",
marginTop:20
},

badge:{
backgroundColor:"gray",
padding:10,
borderRadius:5
},

badgeTexto:{
color:"white"
}

});