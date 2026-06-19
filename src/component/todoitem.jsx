const TodoItem=({todoname,tododueDate,onTodoDelet})=>{
  return ( <>
     <div className="row">
     <div className="col-6">{todoname}</div>
    <div className="col-4">{tododueDate}</div>
    <div className="col-2">
    <button type="button" className="btn btn-danger" onClick={()=>onTodoDelet(todoname)}>Delete</button>
    </div>
  </div>
 </> )
}
export default TodoItem;