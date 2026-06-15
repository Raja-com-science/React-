const TodoItem=({todoitems,tododate})=>{
  return <>
   <div className="row">
    <div className="col-6">
      {todoitems}
    </div>
    <div className="col-4">
      {tododate}
    </div>
    <div className="col-2">
      <button type="button" class="btn btn-danger">Delete</button>
    </div>
  </div>
  </>
}
export default TodoItem;