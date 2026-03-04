// import React, {createContext, useEffect} from "react";

// import AsyncStorage from '@react-native-aync-storage/async-storage';


// export const FavouriteContext = createContext();


// export const FavouritProvider= ({children})=>{

//     const [favouriteTeams,setfavouriteTeams]= useState([]);


//     useEffect(()=> {

//         const loadFavourites= async()=>{

//             const stored= await AsyncStorage.getItem("Favourites");
//             if(stored){
//                 setfavouriteTeams(JSON.parse(stored));
//             }
//         };

//         loadFavourites();

//     },[]);


//     const toggleFavourite = async(teamid)=> {

//         let updated;

//         if(favouriteTeams.includes(teamid)){
//             updated= favouriteTeams.filter(id=> id!== teamid);
//         } else {
//             updated= [...favouriteTeams,teamid];
//         }

//         setfavouriteTeams(updated);

//         await AsyncStorage.setItem("Favourites",JSON.stringify(updated));
//     };

//         return(

//             <FavouriteContext.FavouritProvider value={{favouriteTeams,toggleFavourite}}>

//             {children}
//             </FavouriteContext.FavouritProvider>
//         );

//     }
