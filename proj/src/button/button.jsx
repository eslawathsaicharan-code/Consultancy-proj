import './button.css';
import { MdMessage } from "react-icons/md";
import { IoCall } from "react-icons/io5";
function Button(props){
    return(
        
        <div>
            <button className={props.clas}>{props.icon}  {props.text} </button>
            
        </div>
    )
}
export default Button;