import { useContext } from "react"

import { modeContext } from "../context/mode"
import { useState } from "react"
function Watermark(){

	let[mode,setmode]=useState(useContext(modeContext))
	
	return(<>
	
    <div className={`watermark-center ${mode}`} >
		
		
		Notes.</div>



	
	
	
	
	</>)
}
export default Watermark
