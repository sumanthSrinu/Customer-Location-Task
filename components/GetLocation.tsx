// import React, { useEffect, useState } from "react";
// import { View, StyleSheet, PermissionsAndroid, Platform } from "react-native";
// import MapView, { Marker, Region } from "react-native-maps";
// import Geolocation from "@react-native-community/geolocation";

// const MapScreen: React.FC = () => {
//   const [region, setRegion] = useState<Region | null>(null);
//   console.log(region, 'region')

//   useEffect(() => {
//     const requestLocation = async () => {
//       if (Platform.OS === "android") {
//         const granted = await PermissionsAndroid.request(
//           PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//           {
//             title: "Location Permission",
//             message: "This app needs access to your location.",
//             buttonPositive: "OK",
//           }
//         );
//         if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
//           console.log("Location permission denied");
//           return;
//         }
//       }

//       Geolocation.getCurrentPosition(
//         (position) => {
//           const { latitude, longitude } = position.coords;
//           setRegion({
//             latitude,
//             longitude,
//             latitudeDelta: 0.01,
//             longitudeDelta: 0.01,
//           });
//         },
//         (error) => {
//           console.log("Error getting location", error);
//         },
//         { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
//       );
//     };

//     requestLocation();
//   }, []);

//   return (
//     <View style={styles.container}>
//       {region && (
//         <MapView
//           style={styles.map}
//           initialRegion={region}
//           showsUserLocation={true}
//         >
//           <Marker coordinate={{ latitude: region.latitude, longitude: region.longitude }} />
//         </MapView>
//       )}
//     </View>
//   );
// };

// export default MapScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   map: {
//     width:300,
//     height:500,
//   },
// });

// import React, { useEffect, useState } from "react";
// import { View, StyleSheet, PermissionsAndroid, Platform, TouchableOpacity, Text, Dimensions } from "react-native";
// import MapView, { Marker, Region, Polyline } from "react-native-maps";
// import Geolocation from "@react-native-community/geolocation";
// import MapViewDirections from "react-native-maps-directions";
// import { getApp } from "@react-native-firebase/app";
// import { getFirestore, doc, onSnapshot } from "@react-native-firebase/firestore";

// const GOOGLE_MAPS_APIKEY = "YOUR_API_KEY"; // Replace with your API key

// const destinationDummy = {
//   latitude: 13.6288,
//   longitude: 79.4192,
// };

// const {width,height} = Dimensions.get('window')

// const MapScreen: React.FC = () => {
//   const [region, setRegion] = useState<Region | null>(null);
//   const [startTracking, setTracking] = useState(false)
//   const [destination,setDestination] = useState(destinationDummy)
//   console.log(destination, 'destination')
//   const USER_ID = "user_123";

//   useEffect(() => {
//     const requestLocation = async () => {
//       if (Platform.OS === "android") {
//         const granted = await PermissionsAndroid.request(
//           PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//           {
//             title: "Location Permission",
//             message: "This app needs access to your location.",
//             buttonPositive: "OK",
//           }
//         );
//         if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
//           console.log("Location permission denied");
//           return;
//         }
//       }

//       Geolocation.getCurrentPosition(
//         (position) => {
//           const { latitude, longitude } = position.coords;
//           setRegion({
//             latitude,
//             longitude,
//             latitudeDelta: 0.05,
//             longitudeDelta: 0.05,
//           });
//         },
//         (error) => {
//           console.log("Error getting location", error);
//         },
//         { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
//       );
//     };

//     requestLocation();
//   }, []);

//    useEffect(() => {
//     const app = getApp();
//     const db = getFirestore(app);

//     const docRef = doc(db, "trips", USER_ID);

//     // Subscribe to real-time updates
//     const unsubscribe = onSnapshot(docRef, (docSnap) => {
//       if (docSnap.exists()) {
//         const data = docSnap.data() as Region & { timestamp?: any };
//         setDestination({
//           latitude: data.latitude,
//           longitude: data.longitude,
//         });
//       } else {
//         console.log("No location data available yet.");
//       }
//     });

//     return () => {
//       unsubscribe(); 
//     };
//   }, []);

//   return (
//     <View style={styles.container}>
//       {!startTracking && (
//       <TouchableOpacity onPress={()=>setTracking(true)} style={styles.buttonStyles}>
//         <Text style={styles.btnText}>Start Tracking</Text>
//       </TouchableOpacity>
//       )}
//       {(region && startTracking) && (
//         <MapView
//           style={styles.map}
//           initialRegion={region}
//           showsUserLocation={true}
//         >
//           {/* Marker for user's location */}
//           <Marker coordinate={{ latitude: region.latitude, longitude: region.longitude }} />

//           {/* Marker for destination */}
//           <Marker coordinate={destination} />

//           {/* Route from user to destination */}
//           <MapViewDirections
//             origin={region}
//             destination={destination}
//             apikey={GOOGLE_MAPS_APIKEY}
//             strokeWidth={4}
//             strokeColor="blue"
//           />
//         </MapView>
//       )}
//     </View>
//   );
// };

// export default MapScreen;

// const styles = StyleSheet.create({
//   container: {
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//     backgroundColor: "#f8f9fa", // light neutral background
//     height: height  ,
//     width: width ,
//   },
//   buttonStyles: {
//     backgroundColor: "#2e7d32", // nicer green shade
//     paddingVertical: 12,
//     paddingHorizontal: 24,
//     borderRadius: 25,
//     elevation: 4, // Android shadow
//     shadowColor: "#000", // iOS shadow
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     marginBottom: 15,
//   },
//   btnText: {
//     color: "white",
//     fontSize: 16,
//     fontWeight: "600",
//     letterSpacing: 0.5,
//   },
//   map: {

//     width:  width * 0.9,
//     height:  height * 0.5,
//     borderRadius: 12,
//     overflow: "hidden",
//   },
// });
import React, { useEffect, useState, useRef } from "react";
import { View, StyleSheet, PermissionsAndroid, Platform, TouchableOpacity, Text, Dimensions } from "react-native";
import MapView, { Marker, Region } from "react-native-maps";
import Geolocation from "@react-native-community/geolocation";
import MapViewDirections from "react-native-maps-directions";
import { getApp } from "@react-native-firebase/app";
import { getFirestore, doc, getDoc, onSnapshot, Unsubscribe } from "@react-native-firebase/firestore";

const GOOGLE_MAPS_APIKEY = "YOUR_API_KEY";
const { width, height } = Dimensions.get("window");
const USER_ID = "user_123";

const MapScreen: React.FC = () => {
  const [region, setRegion] = useState<Region | null>(null);
  const [destination, setDestination] = useState<Region | null>(null);
  console.log(destination, "destination")
  const [tracking, setTracking] = useState(false);
  const unsubscribeRef = useRef<Unsubscribe | null>(null);

  // Get user's current location
  useEffect(() => {
    const requestLocation = async () => {
      if (Platform.OS === "android") {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          console.log("Location permission denied");
          return;
        }
      }

      Geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setRegion({ latitude, longitude, latitudeDelta: 0.2, longitudeDelta: 0.2 }); // zoomed out
        },
        (err) => console.log("Error getting location", err),
        { enableHighAccuracy: true }
      );
    };

    requestLocation();
  }, []);

  // Fetch destination once on mount
  useEffect(() => {
    const fetchDestinationOnce = async () => {
      const app = getApp();
      const db = getFirestore(app);
      const docRef = doc(db, "trips", USER_ID);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data() as Region;
        setDestination({
          latitude: data.latitude,
          longitude: data.longitude,
          latitudeDelta: data.latitudeDelta || 0.2,
          longitudeDelta: data.longitudeDelta || 0.2,
        });
      } else {
        console.log("No destination data available yet.");
      }
    };

    fetchDestinationOnce();
  }, []);

  // Start tracking
  const startTracking = () => {
    setTracking(true);
    const app = getApp();
    const db = getFirestore(app);
    const docRef = doc(db, "trips", USER_ID);

    unsubscribeRef.current = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data() as Region;
        setDestination({
          latitude: data.latitude,
          longitude: data.longitude,
          latitudeDelta: data.latitudeDelta || 0.2,
          longitudeDelta: data.longitudeDelta || 0.2,
        });
      }
    });
  };

  // Stop tracking
  const stopTracking = () => {
    setTracking(false);
    if (unsubscribeRef.current) {
      unsubscribeRef.current(); // detach listener
      unsubscribeRef.current = null;
    }
  };

  return (
    <View style={styles.container}>
      {!tracking ? (
        <TouchableOpacity onPress={startTracking} style={styles.buttonStyles}>
          <Text style={styles.btnText}>Start Tracking</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={stopTracking} style={[styles.buttonStyles, { backgroundColor: "#c62828" }]}>
          <Text style={styles.btnText}>Stop Tracking</Text>
        </TouchableOpacity>
      )}

      {region && destination && tracking && (
        <MapView style={styles.map} region={region} showsUserLocation>
          <Marker coordinate={region} />
          <Marker coordinate={destination} />
          <MapViewDirections origin={region} destination={destination} apikey={GOOGLE_MAPS_APIKEY} strokeWidth={4} strokeColor="blue" />
        </MapView>
      )}
    </View>
  );
};

export default MapScreen;

const styles = StyleSheet.create({
  container: { justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#f8f9fa", height, width },
  buttonStyles: { backgroundColor: "#2e7d32", paddingVertical: 12, paddingHorizontal: 24, borderRadius: 25, elevation: 4, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, marginBottom: 15 },
  btnText: { color: "white", fontSize: 16, fontWeight: "600", letterSpacing: 0.5 },
  map: { width: width * 9, height:  height * 0.9, borderRadius: 12, overflow: "hidden" },
});




