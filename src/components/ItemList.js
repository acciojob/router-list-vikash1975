import React from "react";
import {Link} from "react-router-dom";
function ItemList(){

   

    return(
        <div>
        <h1>Item List</h1>
 <nav>
<ul>
    
        <li><Link to="/item1">Item1</Link> </li>
        <li><Link to ="/item2">Item2</Link></li>
       <li><Link to="/item3">Item3</Link></li> 
        
        </ul>
    </nav>
        </div>
    )
}

export default ItemList;