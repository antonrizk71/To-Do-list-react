import { useState } from 'react'
import './App.css'

function App() {


  return (
    <>
      <div className="container py-5 my-5">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h1 className="h4 mb-4">To-Do List</h1>

                <form id="todoForm" className="row g-3">
                  <div className="col-12">
                    <label htmlFor="taskTitle" className="form-label">Task</label>
                    <input
                      type="text"
                      id="taskTitle"
                      className="form-control"
                      placeholder="Enter a task"
                      required
                    />
                    <div className="invalid-feedback">Please enter a task.</div>
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="taskDue" className="form-label">Due Date</label>
                    <input type="date" id="taskDue" className="form-control" />
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="taskPriority" className="form-label">Priority</label>
                    <select id="taskPriority" className="form-select">
                      <option value="low">Low</option>
                      <option value="medium" selected>Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>

                  <div className="col-12 d-flex gap-2">
                    <button type="submit" className="btn btn-primary">
                      <i className="bi bi-plus-lg"></i> Add
                    </button>
                    <button type="button" id="clearAll" className="btn btn-outline-danger">
                      Clear All
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="card mt-4 shadow-sm border-0">
              <div className="card-body">
                <h2 className="h5 mb-3">My Tasks</h2>
                <ul id="todoList" className="list-group"></ul>
                <p id="emptyState" className="text-muted text-center my-3">
                  No tasks yet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
