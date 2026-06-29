import { Outlet } from "react-router-dom"
import Footer from "../component/footer"
import Head from "../component/head";
import FetchStatus from "../component/fetchStates";
import { useSelector } from "react-redux";
import LoadingSpinner from "../component/Loding";

function App() {
  const fetchStatus=useSelector(store => store.fetchStatus || {});

  return (
    <>
    <Head></Head>
    <FetchStatus></FetchStatus>
    {fetchStatus.currentlyFetching ? <LoadingSpinner/>:  <Outlet></Outlet>}
    <Footer></Footer>
    </>
  )
}

export default App
