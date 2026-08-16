import Navbar from "./navbar/navbar";
import './App.css';
import Main from "./main/main";
import Form from "./form/form";

function App(){
  return(
    <>
      <Navbar/>
      <div className="container">
      <Main/>
      <Form/>
      </div>
    </>
  )
}
export default App;