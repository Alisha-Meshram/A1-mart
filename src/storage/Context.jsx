import { createContext, useState } from "react";

export const wishContext=createContext()

export function WishlistProvider({children}){

    const[wishList,setWishList]=useState([])

    function addWishlist(data){
        setWishList([...wishList, data]);
      
    }

    return <wishContext.Provider value={{addWishlist,wishList}}>{children}</wishContext.Provider>
}