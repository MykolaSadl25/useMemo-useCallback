import { memo } from "react"
function Button({id,onDelete}){
    console.log("hu");
    
    return( 
    <button type="button" onClick={()=>onDelete(id)}>Delete</button>
)
}

export default memo(Button)
