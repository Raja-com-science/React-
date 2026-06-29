import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'
import Head from "./component/Head";
import Container from "./component/container";
import Display from "./component/display";
import ButtonV from "./component/button";
import { useState } from "react";
import { useSelector } from "react-redux";
import Privacy from "./component/privacy";

function App() {
  const privacy=useSelector((store)=>store.privacy);
 

  return ( <>
    <Container>
    <center>
    <Head></Head>
    {privacy ? <Privacy/> :  <Display></Display>}
    <ButtonV ></ButtonV>
    </center>
    </Container>
    </>
  )
}

export default App
