import React from "react";
import { users } from "../data/users";
function UserModal({ hideModal, addUss }) {
  function handleSubmit(e) {
    e.preventDefault();
    let formdata = new FormData(e.target);
    let newUser = {
      id: users.lenght == 0 ? 1 : users.at(-1).id + 1,
      name: formdata.get("name"),
      lastname: formdata.get("lastname"),
      job: formdata.get("job"),
      age: formdata.get("age"),
    };
    addUss(newUser);
    e.target.reset();
    hideModal();
  }

  return (
    <div>
      <div onClick={() => hideModal()} className="modal-backdrop">
        <div
          onClick={(stop) => stop.stopPropagation()}
          className="modal-window"
        >
          <div className="modal-header">
            <h2 className="modal-title">Add User</h2>
            <button
              onClick={() => hideModal()}
              type="button"
              className="modal-close"
            >
              &times;
            </button>
          </div>

          <form onSubmit={handleSubmit} className="user-form">
            <div className="user-form__grid">
              <div className="form-group">
                <label className="form-label" htmlFor="name">
                  name
                </label>
                <input
                  className="form-input"
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Kamola"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="lastname">
                  lastname
                </label>
                <input
                  className="form-input"
                  id="lastname"
                  name="lastname"
                  type="text"
                  placeholder="Ismoilova"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="job">
                  job
                </label>
                <input
                  className="form-input"
                  id="job"
                  name="job"
                  type="text"
                  placeholder="Mobile Developer"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="age">
                  age
                </label>
                <input
                  className="form-input"
                  id="age"
                  name="age"
                  type="number"
                  placeholder="22"
                />
              </div>
            </div>

            <div className="modal-actions">
              <button
                onClick={() => hideModal()}
                type="button"
                className="btn btn--cancel"
              >
                cancel
              </button>
              <button type="submit" className="btn btn--submit">
                add user
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UserModal;
