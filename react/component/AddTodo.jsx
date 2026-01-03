function AddTodo() {
  return (
  
 <div className="container ">
        <div class="row kg-1">
          <div className="col-6">
            <input type="text" placeholder=" ENTER TASK" />

          </div>
          <div className="col-4">
            <input type="date" />
          </div>
          <div className="col-2">
            <button type="button" className="btn btn-danger">ADD</button>
          </div>
        </div>
        </div>
  );
}
export default AddTodo;