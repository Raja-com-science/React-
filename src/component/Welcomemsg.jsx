const WelcomeMsg=({onTodoItems})=>{
  return (<>
    {onTodoItems.length === 0 && <h3 className="two">Enjoy your Day.</h3>}

  </>)
   
}
export default WelcomeMsg;