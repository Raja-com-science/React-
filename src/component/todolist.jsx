const TodoList=()=>{
  return <>
   <div className="row">
    <div className="col-6 todo-list">
      <input type="text" placeholder="Enter Todo Here"></input>
    </div>
    <div className="col-4 todo-list">
      <input type="date"></input>
    </div>
    <div className="col-2">
      <button type="button" class="btn btn-success">Add</button>
    </div>
  </div>
  </>
}
export default TodoList;