import { StyleSheet, Text, View, TouchableOpacity, TextInput,} from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';
import { useLayoutEffect } from 'react';

type NextScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Location'
>;
type Props = {
  navigation: NextScreenNavigationProp;
};

const Location = ({navigation}: Props) => {

 useLayoutEffect(() => {
        navigation.setOptions({ headerShown: false });
      }, [navigation]);

  return (
    <View style={styles.container}>
       <TouchableOpacity>
         <LinearGradient
                  colors={['#052b7eff', '#0f41adff', '#103583ff']}
                         start={{ x: 0, y: 0 }}
                         end={{ x: 1, y: 1 }}
                         style={styles.bgColor}
                       >
              <Text style={styles.text}>Change Location</Text>
          </LinearGradient>  
          </TouchableOpacity>   

    <View style={styles.searchBox}>
            <Ionicons name="search" size={20} color="#000" />
            <TextInput placeholder="Search Your City" style={styles.searchInput} />
          </View>
    
        <View style={styles.searchBox1}>
             <Ionicons name="location-sharp" size={20} color="#000" />
            <TextInput placeholder="Choose Location On Map" style={styles.searchInput} />
          </View>

           <View style={styles.card}>
             <Ionicons name="location-sharp" size={20} color="#000" />
             <Text style={styles.para}>Vijayawada</Text>
          </View>
           <View style={styles.card}>
             <Ionicons name="location-sharp" size={20} color="#000" />
             <Text style={styles.para}>Hyderabad</Text>
          </View>
           <View style={styles.card}>
             <Ionicons name="location-sharp" size={20} color="#000" />
             <Text style={styles.para}>Vizag</Text>
          </View>
          
           <View style={styles.card}>
             <Ionicons name="location-sharp" size={20} color="#000" />
             <Text style={styles.para}>Kakinada</Text>
          </View>
               
               <TouchableOpacity
               onPress={()=> navigation.navigate('Rentongo')}
               >
        <LinearGradient
                  colors={['#0f2027', '#2c5364', '#00c6ff']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradient}
                  >
                  <Text style={styles.text}>    
                    Save
                  </Text>
                </LinearGradient>
      </TouchableOpacity>

    </View>
  )
}

export default Location

const styles = StyleSheet.create({
    container: {
        flex:1,
    },
     bgColor: {
      padding: 20,
      borderBottomRightRadius: 20,
      borderBottomLeftRadius: 20,
      marginBottom: 20,
    },
    text: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fbfafaff',
        alignSelf: 'center',
        marginTop: 10,
        textAlign: 'center',
    },
    searchBox: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    marginHorizontal: 15,
    borderRadius: 35,
    paddingHorizontal: 10,
    alignItems: 'center',
    marginBottom: 10,
    height: 60,
    paddingTop: 5,
    borderStyle: 'solid',
    borderColor: '#ccc',
    borderWidth: 1.5,

  },
  searchInput: { flex: 1, paddingVertical: 8, fontSize: 14 },
   searchBox1: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    marginHorizontal: 15,
    borderRadius: 15,
    paddingHorizontal: 10,
    alignItems: 'center',
    marginBottom: 10,
    height: 50,
    width: 250,
    paddingTop: 5,
    borderStyle: 'solid',
    borderColor: '#ccc',
    borderWidth: 1.5,
    marginTop: 10,
  },
    card: { 
    width: '90%',
    backgroundColor: '#f6f8fdff',
    borderStyle: 'solid',   
    borderColor: '#030609ff',
    flexDirection: 'row',
    marginTop: 20,
    marginLeft: 10,
    alignSelf: 'center',
  },
    para: {
      fontSize: 16,
      fontWeight: 'bold',
        color: '#000000',
        marginLeft: 10,
    },

    gradient: {
    height: 50,
    borderRadius: 8,    
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 300,
    marginLeft: 50,
    width: 300
  },
})