import { HugeiconsIcon } from "@hugeicons/react"
import { DocumentValidationIcon } from "@hugeicons/core-free-icons"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { faPencil, faXmark,faThumbtackSlash,faDownload } from '@fortawesome/free-solid-svg-icons'
import {useState,useRef} from "react"
import { motion } from "motion/react"
import {infContext} from "../context/data"
import { useContext } from "react"
import { modeContext } from "../context/mode"


function Card({delb,index,editb,re,topic,content,addtomain,simpleb}){
    let t = useContext(infContext)
	let mode = useContext(modeContext)
    
    
  const Color = index % 2 === 0 ? '#05E823' : '#006BF7'
  
  
  
   
    
    
   
    
    
   
    // hee
   
	return(<>
    <motion.div id="card"  > 
        <div id="content">
            <span id="p1">
        <HugeiconsIcon id="icon" size="20px" color="#F8F8FF" icon={DocumentValidationIcon} />
        <button id="bu" onClick={()=>{addtomain(topic)}}><FontAwesomeIcon size="20px" color="#F8F8FF" icon={faThumbtackSlash} /></button>
        </span>
        <span id="p2"> 
           <p>{content}</p>
        </span>
        <span id="p3">
            <button id="edit" onClick={()=>{editb(topic,content)}}>
        <FontAwesomeIcon size="20px" color="#F8F8FF" icon={faPencil} />
        </button>
        <button id="cross" onClick={()=>{delb(topic)}}>
        <FontAwesomeIcon  size="20px" color="#F8F8FF" icon={faXmark} />
        </button>
        <button id="cross" onClick={()=>{simpleb(topic,content)}} >
                <FontAwesomeIcon  size="20px" color="#F8F8FF" icon={faDownload} />
                </button>
        
            
            
        </span>
            
        </div>
        <div id="title" style={{backgroundColor:Color}}>
            <p className={`${mode}`}>{topic}</p>
      
        </div>



    </motion.div>
   



	
	
	
	
	</>)
}
export default Card
