function Todoitem1() {
    let todoname="milk";
    let date="2024-08-10";

    return (
<div className="container">
        <div class="row kg-1">
        <div className="col-6">
          {todoname}

        </div>
        <div className="col-4">
       {date}
        </div>
        <div className="col-2">
          <button type="button" class="btn btn-dark kg-button">DELETE</button>
        </div>
      </div>
      </div>
    );
    
}
export default Todoitem1;
