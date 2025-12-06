
import {BrowserRouter as Router, Route,Switch} from "react-router-dom";
import React from "react";
import Item3 from "./Item3";
import Item1 from "./Item1";
import Item2 from "./Item2";
import ItemList from "./ItemList";

function App(){
  return(
    
   <Router>
 <Route exact path="/" component={ItemList} />

    <Switch>
      <Route  path="/item1" component={Item1} />
      <Route  path="/item2" component={Item2} />
      <Route path="/item3" component={Item3} />
    </Switch>
   </Router>
  )
}

export default App;