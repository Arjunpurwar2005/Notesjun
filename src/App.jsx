import Watermark from "./components/Watermark"
import Card from "./components/Card"
import { ToastContainer, toast } from 'react-toastify';
import Card1 from "./components/Card1"
import { faMoon,faSun } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'



import { useState,useRef,useEffect,useReducer} from "react"
import { motion } from "motion/react"
import {infContext} from "./context/data"
import { useContext } from "react"
import { modeContext } from "./context/mode";



function App(){
	let[state,setstate]=useState(0)
	let[mode,setmode]=useState(useContext(modeContext))
	console.log(mode)
	let mo= mode==="dark"?<FontAwesomeIcon size="28px"  color="#F8F8FF" icon={faSun} />:<FontAwesomeIcon size="28px" color="#F8F8FF" icon={faMoon} />
	
	let da = useContext(infContext)
	let saved=JSON.parse(localStorage.getItem("name"))
		let update=JSON.parse(localStorage.getItem("update"))

	let[showadd,setshowadd]=useState("flex")
	let[showedit,setshowedit]=useState("none")
	
	let[contenti,setcontenti]=useState()
	let[index,setindex]=useState()
		let[indexb,setindexb]=useState()
		let[showup,setshowup]= useState("none")

	let[topici,settopici]=useState()
  let[arr,setarr]=useState(()=>{
	if(saved){
		return saved
	}
	else{
		return []
	}

  })
    let[book,setbook]=useState(()=>{
	if(update){
		return update
	}
	else{
		return []
	}

  })
  let divi=useRef(null)
 


	function handlecontent(e){
		setcontenti(e.target.value)


	}
	function handletopic(e){
		settopici(e.target.value)

	}
	function ondelete(x){
		setarr(arr.filter(function(value){
			return value.topic!==x
		}))
		

	}
	function ondeleteb(x){
		setbook(book.filter(function(value){
			return value.topic!==x
		}))

	}
	let msg = book.length?<h1  className={`message z`} >You pinned,{book.length} Task</h1>:<h1  className={`message k`} >There is no yet Pinned Task</h1>
	function ed(){
		if(topici && contenti){
			let obj=[...arr]
      obj.splice(index,1,{topic:topici,content:contenti})
      setarr(obj)
	  setshowadd("flex")
		setshowedit("none")
		settopici('')
		setcontenti("")

		}
		else{
			toast.error("Please Enter Something")
		}
      
      
	}
	function onedb(y,z){
		setshowadd("none")
		setshowedit("none")
		setshowup("flex")
      settopici(y)
      setcontenti(z)
		setindexb(book.indexOf(book.find(function(value){
			return value.topic===y
		})))
		
		

	}
	function oneditb(){
		if(topici && contenti){
			let obj1=[...book]
      obj1.splice(indexb,1,{topic:topici,content:contenti})
      setbook(obj1)
	  setshowadd("flex")
		setshowedit("none")
		setshowup("none")
		settopici('')
		setcontenti("")


		}
		else{
			toast.error("Please Enter Something")
		}
		  
	}

	

	function onedit(y,z){
		setshowadd("none")
		setshowedit("flex")
      settopici(y)
      setcontenti(z)
		setindex(arr.indexOf(arr.find(function(value){
			return value.topic===y
		})))
		console.log(index)
		// let obj=[...arr]
		// obj.splice(index,1,{topic:topici,content:contenti})
		// setarr(obj)
      
	}
	function downloadsimple(t,c){
		toast.success(`Your ${t}.txt is Downloading..`)
		
  // Create a blob with the note content
  const blob = new Blob([c], { type: "text/plain" });

  // Create a temporary download link
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);

  // File name will be based on title (replace spaces)
  link.download = `${t.replace(/\s+/g, "_")}.txt`;

  // Trigger the download
  link.click();

  // Cleanup
  URL.revokeObjectURL(link.href);


	}
	function downloadb(t,c){
		toast.success(`Your ${t}.txt is Downloading..`)
		const blob = new Blob([c], { type: "text/plain" });

  // Create a temporary download link
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);

  // File name will be based on title (replace spaces)
  link.download = `${t.replace(/\s+/g, "_")}.txt`;

  // Trigger the download
  link.click();

  // Cleanup
  URL.revokeObjectURL(link.href);

		

	}

	

	
	function onadd(){
		if(topici && contenti){
			setarr([...arr,{topic:topici,content:contenti}])
	settopici("")
	setcontenti('')
      }
	  else{
		toast.error("Please Enter Something")
	  }
    
		

	
      

		
		
		
		
	}
	function addtobook(x){
		setarr(arr.filter(function(value){
			return value.topic!==x
		}))
		setbook([...book,arr.find(function(value){
			return value.topic===x
		})])
		



	}
	function addtomain(y){
		setbook(book.filter(function(value){
			return value.topic!==y
		}))
		setarr([...arr,book.find(function(value){
			return value.topic===y
		})])
		
	}

	function change(){
		if(state===0){
			setmode('light')
			localStorage.setItem("mode","light")
			setstate(1)

		}
		else if(state===1){
			setmode("dark")
			localStorage.setItem("mode","dark")

			setstate(0)
		}
		
	}
	useEffect(()=>{
		localStorage.setItem("name",JSON.stringify(arr))
				localStorage.setItem("update",JSON.stringify(book))


	},[arr,book])
	return(<>
	<modeContext.Provider value={mode}>
		<modeContext.Provider value={mode}>
	<Watermark>

	</Watermark>
	</modeContext.Provider>
	<div id="portion" className={`${mode}`}>
		<div id="nav">
		<div id="part1">
			<input onChange={handletopic} className= {`in ${mode} `} type="text" placeholder="Enter Topic Name" value={topici}></input>
			<input onChange={handlecontent} className={`in ${mode} `} type="text" placeholder="Enter content" value={contenti}></input>
			<button className={`b ${mode}`}id="addb" onClick={onadd} style={{display:showadd}}>Add</button>
			<button className={`b ${mode}`} id="editb" onClick={ed} style={{display:showedit}} >Update</button>
			<button className={`b ${mode}`} id="editb" onClick={oneditb} style={{display:showup}} >Update</button>
		</div>
		<div id="logo"><button id="modebutton" onClick={change}>{mo}</button></div>
		
		</div>
		<div id="m" className={`${mode}`}>
			<span id="pin1" className={`${mode}`}>
			{msg}
			</span>
			<span id="pin2" className={`${mode}`}>
			{book.map(function(value,index){
				return <Card1  simpleb={downloadb} index={index} editb={onedb} delb={ondeleteb} addtomain={addtomain}topic={value.topic} content={value.content}></Card1>
			})}
			</span>

		</div>
		
		<div id="part2" ref={divi} className={`${mode}`}>
			{arr.map(function(val,index){
				
				return(
			
				
				<infContext.Provider value={{topic:val.topic,content:val.content}}>

				
				 <Card re={divi} simple={downloadsimple} addtobook={addtobook} edit={onedit} del={ondelete}  index={index}></Card>
				 </infContext.Provider>
				 
			)
				
			})}

			
		</div>
	</div>
	</modeContext.Provider>
	

	
	
	</>)
}
export default App
// import Watermark from "./components/Watermark"
// import Card from "./components/Card"
// import { useState,useRef,useEffect,useReducer} from "react"
// import { motion } from "motion/react"


// function App(){
	
// 	let[showadd,setshowadd]=useState("flex")
// 	let[showedit,setshowedit]=useState("none")
	
// 	let[contenti,setcontenti]=useState()
// 	let[index,setindex]=useState()
// 	let[topici,settopici]=useState()
// 	function reducerf(arr,action){
// 		switch(action.type){
// 			case "ADD":
// 				return [...arr,{topic:topici,content:contenti}]
// 			case 'DELETE':
// 				return arr.filter(function(value){
// 					return value.topic!==action.payload
// 				})
// 			case 'EDIT':
// 				let obj=[...arr]
// 				obj.splice(index,1,{topic:topici,content:contenti})
// 				return obj
		


// 			default:
// 				return arr
// 		}

// 	}
//   let[arr,dispatch]=useReducer(reducerf,[])
//   let divi=useRef(null)


// 	function handlecontent(e){
// 		setcontenti(e.target.value)


// 	}
// 	function handletopic(e){
// 		settopici(e.target.value)

// 	}
// 	function ondelete(x){
// 		// setarr(arr.filter(function(value){
// 		// 	return value.topic!==x
// 		// }))
// 		dispatch({type:'DELETE',payload:x})

// 	}
// 	function ed(){
//     //   let obj=[...arr]
//     //   obj.splice(index,1,{topic:topici,content:contenti})
//     //   setarr(obj)
// 	//   setshowadd("flex")
// 	// 	setshowedit("none")
// 	dispatch({type:'EDIT'})
      
// 	}

	

// 	function onedit(y,z){
// 		setshowadd("none")
// 		setshowedit("flex")
//       settopici(y)
//       setcontenti(z)
// 		setindex(arr.indexOf(arr.find(function(value){
// 			return value.topic===y
// 		})))
// 		console.log(index)
// 		// let obj=[...arr]
// 		// obj.splice(index,1,{topic:topici,content:contenti})
// 		// setarr(obj)
      
// 	}


	

// 	function onadd(){
// 		dispatch({type:'ADD'})
      
		

// 	// setarr([...arr,{topic:topici,content:contenti}])
      

		
		
		
		
// 	}
	

// 	return(<>

// 	<Watermark></Watermark>
// 	<div id="portion" >
// 		<div id="part1">
// 			<input onChange={handletopic} className="in" type="text" placeholder="Enter Topic Name" value={topici}></input>
// 			<input onChange={handlecontent} className="in" type="text" placeholder="Enter content" value={contenti}></input>
// 			<button className="b"id="addb" onClick={onadd} style={{display:showadd}}>Add</button>
// 			<button className="b" id="editb" onClick={ed} style={{display:showedit}} >Update</button>
// 		</div>
// 		<div id="part2" ref={divi}>
// 			{arr.map(function(val,index){
// 				return <Card re={divi} edit={onedit} del={ondelete} topic={val.topic} index={index} content={val.content}></Card>
// 			})}

			
// 		</div>
// 	</div>

	
	
// 	</>)
// }
// export default App