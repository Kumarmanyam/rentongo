import { StyleSheet, Text, TouchableOpacity, View, Image, ScrollView,} from 'react-native'
import React, { useState } from 'react'
// import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// import { RootStackParamList } from '../src/App';
import LinearGradient from 'react-native-linear-gradient';
import { Ionicons } from '@react-native-vector-icons/ionicons';


// type NextScreenNavigationProp = NativeStackNavigationProp<
//   RootStackParamList,
//   'LoginPage'
// >;

// type Props = {
//   navigation: NextScreenNavigationProp;
// };




const ProfileInfo = () => {

    type IconName = 'car-outline' | 'reorder-four-outline' | 'car-sport-outline' | 'person-outline';
  
  interface Tab {
    key: string;
    icon: IconName;
    label: string;
  }
  
  const tabs: Tab[] = [
    { key: 'rental', icon: 'car-outline', label: 'Rental' },
    { key: 'list', icon: 'reorder-four-outline', label: 'Bookings' },
    { key: 'auto', icon: 'car-sport-outline', label: 'Auto' },
    { key: 'profile', icon: 'person-outline', label: 'Profile' },
  ];

  const [activeTab, setActiveTab] = useState<string>('rental');
  

  return (

<View style={styles.container}>
    <TouchableOpacity>
   <LinearGradient
            colors={['#2563EB', '#2563EB', '#b1caffff']}
                   start={{ x: 0, y: 0 }}
                   end={{ x: 1, y: 1 }}
                   style={styles.bgColor}
                 >
        <Image style={styles.image} source={require('../assets/profile.png')} />
        <Text style={styles.text}>Kumar</Text>
    </LinearGradient>  
    </TouchableOpacity>              

      <Text style={styles.heading}>ProfileInfo</Text>

<ScrollView>
    <View style={styles.card}>
        <Image style={styles.image1} source={require('../assets/profileinfo.png')} />
        <Text style={styles.textInfo}>My Profile</Text>
        <Image source={require('../assets/rightarrow.png')} 
        style={styles.arrowImg}/>
    </View>

     <View style={styles.card}>
        <Image style={styles.image1} source={require('../assets/profileinfo.png')} />
        <Text style={styles.textInfo}>My Booking</Text>
        <Image source={require('../assets/rightarrow.png')} 
        style={styles.arrowImg}/>
    </View>
     <View style={styles.card}>
        <Image style={styles.image1} source={require('../assets/profileinfo.png')} />
        <Text style={styles.textInfo}>My List Bookings</Text>
        <Image source={require('../assets/rightarrow.png')} 
        style={styles.arrowImg}/>
    </View>
     <View style={styles.card}>
        <Image style={styles.image1} source={require('../assets/profileinfo.png')} />
        <Text style={styles.textInfo}>Change Language</Text>
        <Image source={require('../assets/rightarrow.png')} 
        style={styles.arrowImg}/>
    </View>
    <View style={styles.card}>
        <Image style={styles.image1} source={require('../assets/profileinfo.png')} />
        <Text style={styles.textInfo}>Refer & Earn</Text>
        <Image source={require('../assets/rightarrow.png')} 
        style={styles.arrowImg}/>
    </View>


    <Text style={styles.heading}>Support & Settings</Text>
<View style={styles.card}>
        <Image style={styles.image1} source={require('../assets/profileinfo.png')} />
        <Text style={styles.textInfo}>Refer & Earn</Text>
        <Image source={require('../assets/rightarrow.png')} 
        style={styles.arrowImg}/>
    </View>
    <View style={styles.card}>
        <Image style={styles.image1} source={require('../assets/profileinfo.png')} />
        <Text style={styles.textInfo}>Refer & Earn</Text>
        <Image source={require('../assets/rightarrow.png')} 
        style={styles.arrowImg}/>
    </View>
    <View style={styles.card}>
        <Image style={styles.image1} source={require('../assets/profileinfo.png')} />
        <Text style={styles.textInfo}>Refer & Earn</Text>
        <Image source={require('../assets/rightarrow.png')} 
        style={styles.arrowImg}/>
    </View>
        <View style={styles.card}>
        <Image style={styles.image1} source={require('../assets/profileinfo.png')} />
        <Text style={styles.textInfo}>Log Out</Text>
        <Image source={require('../assets/rightarrow.png')} 
        style={styles.arrowImg}/>
    </View>
</ScrollView>  

      {/* Center Floating Button */}
       <TouchableOpacity style={styles.centerButton}>
        <LinearGradient
          colors={['#0f1e53', '#60c4ff']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientCircle}
        >
          <Ionicons name="add" size={30} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>

      {/* Bottom Navigation */}
      <View style={styles.tabContainer}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity 
              key={tab.key} 
              style={styles.tabItem}
              onPress={() => setActiveTab(tab.key)}
            >
              <Ionicons
                name={tab.icon}
                size={24}
                color={isActive ? '#0f41ad' : '#aaa'}
              />
              <Text style={[
                styles.tabLabel,
                isActive && styles.activeLabel
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

    
</View>
  )
}

export default ProfileInfo

const styles = StyleSheet.create({
    container: {
    flex: 1,
    },
    image: {
      width: 50,
      height: 50, 
        marginTop: 40, 
  
      alignSelf: 'center',
      borderStyle: 'solid',
        borderColor: '#e9eaeeff',
        borderWidth: 2,
        padding: 20,
    },
    bgColor: {
      padding: 20,
    },
    text: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fbfafaff',
        alignSelf: 'center',
        marginTop: 10,
    },
    heading: {
        fontSize: 25,
        fontWeight: 'bold',
        color: '#000000',
       marginLeft: 10,
        marginTop: 20,
    },
    card: {
        width: '90%',
        backgroundColor: '#f6f8fdff',
        borderStyle: 'solid',
        borderColor: '#030609ff',
        flexDirection: 'row',
        marginTop: 20,
        marginLeft: 10,
    },
     image1: {
      width: 30,
      height: 30,  

    },
    textInfo: {
        fontSize: 18,
        fontWeight: 'bold', 
        color: '#000000',
        marginLeft: 50,
    },  
    arrowImg: {
       width:25, height:25, marginLeft:"auto", 
    },

    /* added minimal styles used in JSX */
    centerButton: {
        position: 'absolute',
        bottom: 60,
        alignSelf: 'center',
        width: 60,
        height: 60,
        borderRadius: 30,
        overflow: 'hidden',
        elevation: 5,
    },
    gradientCircle: {
      flex: 1,
      borderRadius: 30,
      alignItems: 'center',
      justifyContent: 'center',
      
    },
    tabContainer: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 60,
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      backgroundColor: '#fff',
    },
    tabItem: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    tabLabel: {
      fontSize: 12,
      color: '#888',
    },
    activeLabel: {
      color: '#0f41ad',
      fontWeight: 'bold',
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'flex-end',
    },
    modalBox: {
      backgroundColor: '#fff',
      padding: 20,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: 'bold',
    },
        
})