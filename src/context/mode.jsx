
import {createContext} from "react"
export const modeContext = createContext(()=>{
    if(localStorage.getItem("mode")){
        return localStorage.getItem("mode")
    }
    else{
        return "dark"
    }
})
