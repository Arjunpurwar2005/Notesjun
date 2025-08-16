import { HugeiconsIcon } from "@hugeicons/react"
import { DocumentValidationIcon } from "@hugeicons/core-free-icons"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { faPencil, faXmark,faThumbtack,faDownload } from '@fortawesome/free-solid-svg-icons'
import {useState,useRef} from "react"
import { motion } from "motion/react"
import {infContext} from "../context/data"
import { useContext } from "react"
import { modeContext } from "../context/mode"

function Card({del,index,edit,re,addtobook,simple}){
    let t = useContext(infContext)
	let mode = useContext(modeContext)
    
  const Color = index % 2 === 0 ? '#006BF7' : '#05E823'
  
  
  
   
    
    
   
    
    
   
    
   
	return(<>
    <motion.div id="card" drag dragConstraints={re} className={`${mode}`} > 
        <div id="content" className={`${mode}`}>
            <span id="p1">
        <HugeiconsIcon id="icon" className={`${mode}`} size="20px" color="#F8F8FF" icon={DocumentValidationIcon} />
        <button onClick={()=>{addtobook(t.topic)}} id="bu" className={`${mode}`}><FontAwesomeIcon size="20px" color="#F8F8FF" icon={faThumbtack} /></button>
        </span>
        
        <span id="p2" className={`${mode}`}>
           <p>{t.content}</p>
        </span>
        <span id="p3" className={`${mode}`}>
            <button id="edit" className={`${mode}`} onClick={()=>{edit(t.topic,t.content)}}>
        <FontAwesomeIcon size="20px" color="#F8F8FF" icon={faPencil} />
        </button>
        <button id="cross" className={`${mode}`} onClick={()=>{del(t.topic)}}>
        <FontAwesomeIcon  size="20px" color="#F8F8FF" icon={faXmark} />
        </button>
        <button id="cross" className={`${mode}`} onClick={()=>{simple(t.topic,t.content)}} >
        <FontAwesomeIcon  size="20px" color="#F8F8FF" icon={faDownload} />
        </button>
        
            
            
        </span>
            
        </div>
        <div id="title" className={`${mode}`} style={{backgroundColor:Color}}>
            <p className={`${mode}`}>{t.topic}</p>
      
        </div>



    </motion.div>
   



	
	
	
	
	</>)
}
export default Card
