import { input, p } from "framer-motion/client";
import { useState } from "react";

export default function ReviewInfo({
  Person,
  onNext,
  updateGeninfo,
  updateAcadinfo,
}) {
  const [isEditing, setEdit] = useState(false);
  const [editId, seteditId] = useState(null);

  return (
    <div className="review">
      <div className="maintitle">
        <h1>Review Info</h1>
      </div>
      <div className="Geninfo">
        <h2>General Information</h2>
        <ul>
          {" "}
          <li>
            <div className="name">
              <div>
                <p>Name :</p>
              </div>
              <div>
                {isEditing && editId === 1 ? (
                  <input
                    type="text"
                    value={Person.generalinfo.name}
                    onChange={(e) => {
                      updateGeninfo("name", e.target.value);
                    }}
                    onBlur={(e) => {
                      setEdit(false);
                    }}
                  />
                ) : (
                  <p>{Person.generalinfo.name}</p>
                )}
              </div>
              <div>
                <a
                  onClick={(e) => {
                    setEdit(true);
                    seteditId(1);
                  }}
                >
                  Edit
                </a>
              </div>
            </div>
          </li>
          <li>
            <div className="lastname">
              <div>
                <p>Last name :</p>
              </div>
              <div>
                {isEditing && editId === 2 ? (
                  <input
                    type="text"
                    value={Person.generalinfo.lastname}
                    onChange={(e) => {
                      updateGeninfo("lastname", e.target.value);
                    }}
                    onBlur={(e) => {
                      setEdit(false);
                    }}
                  />
                ) : (
                  <p>{Person.generalinfo.lastname}</p>
                )}
              </div>
              <div>
                <a
                  onClick={(e) => {
                    setEdit(true);
                    seteditId(2);
                  }}
                >
                  Edit
                </a>
              </div>
            </div>
          </li>
          <li>
            <div className="age">
              <div>
                <p>Age :</p>
              </div>
              <div>
                {isEditing && editId === 3 ? (
                  <input
                    type="text"
                    value={Person.generalinfo.lastname}
                    onChange={(e) => {
                      updateGeninfo("age", e.target.value);
                    }}
                    onBlur={(e) => {
                      setEdit(false);
                    }}
                  />
                ) : (
                  <p>{Person.generalinfo.age}</p>
                )}
              </div>
              <div>
                <a
                  onClick={(e) => {
                    setEdit(true);
                    seteditId(3);
                  }}
                >
                  Edit
                </a>
              </div>
            </div>
          </li>
          <li>
            <div className="phone">
              <div>
                <p>Phone :</p>
              </div>
              <div>
                {isEditing && editId === 4 ? (
                  <input
                    type="text"
                    value={Person.generalinfo.phone}
                    onChange={(e) => {
                      updateGeninfo("phone", e.target.value);
                    }}
                    onBlur={(e) => {
                      setEdit(false);
                    }}
                  />
                ) : (
                  <p>{Person.generalinfo.phone}</p>
                )}
              </div>
              <div>
                <a
                  onClick={(e) => {
                    setEdit(true);
                    seteditId(4);
                  }}
                >
                  Edit
                </a>
              </div>
            </div>
          </li>
          <li>
            <div className="address">
              <div>
                <p>Address :</p>
              </div>
              <div>
                {isEditing && editId === 5 ? (
                  <input
                    type="text"
                    value={Person.generalinfo.address}
                    onChange={(e) => {
                      updateGeninfo("address", e.target.value);
                    }}
                    onBlur={(e) => {
                      setEdit(false);
                    }}
                  />
                ) : (
                  <p>{Person.generalinfo.phone}</p>
                )}
              </div>
              <div>
                <a
                  onClick={(e) => {
                    setEdit(true);
                    seteditId(5);
                  }}
                >
                  Edit
                </a>
              </div>
            </div>
          </li>
        </ul>
      </div>
      <div className="acadInfo">
        <h2>Academic Information :</h2>
        <div>
          <ul>
            {Person.academicBackground.map((diploma, i) => (
              <li key={i}>
                <p>
                  {" "}
                  {i + 1 === 1 ? i + 1 + "st" : i + 1 + "nd"} Diploma :{" "}
                  {diploma.title}
                </p>
                {isEditing && (
                  <div className="modal">
                    <div className="modal-content">
                      <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                      </ul>
                    </div>
                  </div>
                )}
                <a
                  onClick={(e) => {
                    setEdit(true);
                  }}
                >
                  Edit
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
