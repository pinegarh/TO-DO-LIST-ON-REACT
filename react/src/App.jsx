import './App.css';
import Appname from "../component/Appname.jsx";
import AddTodo from "../component/AddTodo.jsx";
import Todoitem1 from "../component/Todoitem1.jsx";
import Todoitem2 from "../component/Todoitem2.jsx";
function App() {

  return (
    <center className="to-do container center ">
      <Appname />


      <AddTodo />
      <Todoitem1 />
      <Todoitem2 />
 
    </center>
  );
}
export default App;
