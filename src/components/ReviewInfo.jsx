import { div, input, p } from "framer-motion/client";
import { useState } from "react";
import Background from "three/src/renderers/common/Background.js";

export default function ReviewInfo({
  Person,
  onNext,
  updateGeninfo,
  updateAcadinfo,
  checkValidity,
  updateProinfo,
}) {
  const [editIndex, setEditIndex] = useState(null);
  const [isEditing, setEdit] = useState(false);
  const [editId, seteditId] = useState(null);
  const [professionalBackgroundCopy, setProfessionalBackgroundCopy] = useState({
    title: "",
    company: "",
    startYear: "",
    endYear: "",
  });
  const [academicBackgroundCopy, setAcademicBackgroundCopy] = useState({
    DegreeType: "",
    Level: "",
    title: "",
    Institution: "",
    startYear: "",
    endYear: "",
  });
  function saveValuesPRO(type, value) {
    setProfessionalBackgroundCopy((prevPerson) => ({
      ...prevPerson,
      [type]: value,
    }));
  }
  function saveValues(type, value) {
    setAcademicBackgroundCopy((prevPerson) => ({
      ...prevPerson,
      [type]: value,
    }));
  }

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
            <div className="namediv">
              <div>
                <p>Name :</p>
              </div>
              <div>
                {isEditing && editId === 1 ? (
                  <input
                    type="text"
                    className="name"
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
            <div className="lastnamediv">
              <div>
                <p>Last name :</p>
              </div>
              <div>
                {isEditing && editId === 2 ? (
                  <input
                    type="text"
                    className="lastname"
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
            <div className="agediv">
              <div>
                <p>Age :</p>
              </div>
              <div>
                {isEditing && editId === 3 ? (
                  <input
                    type="text"
                    className="age"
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
            <div className="phonediv">
              <div>
                <p>Phone :</p>
              </div>
              <div>
                {isEditing && editId === 4 ? (
                  <input
                    className="phone"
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
            <div className="addressdiv">
              <div>
                <p>Address :</p>
              </div>
              <div>
                {isEditing && editId === 5 ? (
                  <input
                    type="text"
                    className="address"
                    value={Person.generalinfo.address}
                    onChange={(e) => {
                      updateGeninfo("address", e.target.value);
                    }}
                    onBlur={(e) => {
                      setEdit(false);
                    }}
                  />
                ) : (
                  <p>{Person.generalinfo.address}</p>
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
                {isEditing && editIndex === i && editId == 6 && (
                  <div className="modal">
                    <div className="modal-content">
                      <ul>
                        <li>
                          <p>Degree Type :</p>
                          <select
                            name="DegreeType"
                            id="DegreeType"
                            value={academicBackgroundCopy.DegreeType}
                            onChange={(e) => {
                              saveValues("DegreeType", e.target.value);
                            }}
                          >
                            <option value="Academic">Academic</option>
                            <option value="Professional">Professional</option>
                            <option value="Certificate">Certificate</option>
                          </select>
                        </li>

                        {academicBackgroundCopy.DegreeType === "Academic" ? (
                          <li>
                            <label htmlFor="degree">Degree level :</label>
                            <select
                              className="degree"
                              name="degree"
                              id="degree"
                              value={academicBackgroundCopy.Level}
                              onChange={(e) => {
                                saveValues("Level", e.target.value);
                              }}
                            >
                              <option value="Bachelor">Bachelor Degree</option>
                              <option value="Master">Master's Degree</option>
                              <option value="PhD">PhD</option>
                            </select>
                          </li>
                        ) : academicBackgroundCopy.DegreeType ===
                          "Professional" ? (
                          <li>
                            <label htmlFor="degree">Degree level :</label>
                            <select
                              className="degree"
                              name="degree"
                              id="degree"
                              value={academicBackgroundCopy.Level}
                              onChange={(e) => {
                                saveValues("Level", e.target.value);
                              }}
                            >
                              <option value="Pro-Bachelor">
                                Professional Bachelors
                              </option>
                              <option value="Pro-Master">
                                Professional Masters
                              </option>
                            </select>
                          </li>
                        ) : null}
                        <li>
                          <p>Title :</p>
                          <input
                            className="title"
                            type="text"
                            value={academicBackgroundCopy.title}
                            onChange={(e) => {
                              saveValues("title", e.target.value);
                            }}
                          />
                        </li>
                        <li>
                          <p>Institution :</p>
                          <input
                            type="text"
                            className="institution"
                            value={academicBackgroundCopy.Institution}
                            onChange={(e) => {
                              saveValues("Institution", e.target.value);
                            }}
                          />
                        </li>
                        <li>
                          <p>Start Year :</p>
                          <input
                            type="text"
                            className="startYear"
                            value={academicBackgroundCopy.startYear}
                            onChange={(e) => {
                              saveValues("startYear", e.target.value);
                            }}
                          />
                        </li>
                        <li>
                          <p>End Year :</p>
                          <input
                            className="endYear"
                            type="text"
                            value={academicBackgroundCopy.endYear}
                            onChange={(e) => {
                              saveValues("endYear", e.target.value);
                            }}
                          />
                        </li>
                        <li>
                          <div>
                            <button
                              onClick={(e) => {
                                checkValidity(
                                  "Academic",
                                  academicBackgroundCopy,
                                  true
                                );
                                Object.keys(diploma).forEach((key) => {
                                  let value = academicBackgroundCopy[key];
                                  if (
                                    key === "Level" &&
                                    academicBackgroundCopy.DegreeType ===
                                      "Certificate"
                                  ) {
                                    value = "";
                                  }
                                  updateAcadinfo(i, key, value);
                                });

                                setEdit(false);
                              }}
                            >
                              Confirm
                            </button>
                          </div>
                          <div>
                            <button
                              onClick={(e) => {
                                setEdit(false);
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
                <a
                  onClick={(e) => {
                    setEdit(true);
                    seteditId(6);
                    setEditIndex(i);
                    setAcademicBackgroundCopy({ ...diploma });
                  }}
                >
                  Edit
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="ProfessionalInfo">
        <h2>Professional Information :</h2>
        <div>
          <ul>
            {Person.professionalBackground.map((experience, i) => (
              <li key={i}>
                <p>
                  {" "}
                  {i + 1 === 1 ? i + 1 + "st" : i + 1 + "nd"} Work Experience :{" "}
                  {experience.title}
                </p>
                {isEditing && editIndex === i && editId === 7 && (
                  <div className="modal">
                    <div className="modal-content">
                      <ul>
                        <li>
                          <p>Title :</p>
                          <input
                            className="title"
                            type="text"
                            value={professionalBackgroundCopy.title}
                            onChange={(e) => {
                              saveValuesPRO("title", e.target.value);
                            }}
                          />
                        </li>
                        <li>
                          <p>Company :</p>
                          <input
                            type="text"
                            className="company"
                            value={professionalBackgroundCopy.company}
                            onChange={(e) => {
                              saveValuesPRO("company", e.target.value);
                            }}
                          />
                        </li>
                        <li>
                          <p>Start Year :</p>
                          <input
                            type="text"
                            className="startYear"
                            value={professionalBackgroundCopy.startYear}
                            onChange={(e) => {
                              saveValuesPRO("startYear", e.target.value);
                            }}
                          />
                        </li>
                        <li>
                          <p>End Year :</p>
                          <input
                            type="text"
                            className="endYear"
                            value={professionalBackgroundCopy.endYear}
                            onChange={(e) => {
                              saveValuesPRO("endYear", e.target.value);
                            }}
                          />
                        </li>
                        <li>
                          <div>
                            <button
                              onClick={() => {
                                checkValidity(
                                  "Professional",
                                  professionalBackgroundCopy,
                                  true
                                );
                                Object.keys(experience).forEach((key) => {
                                  updateAcadinfo(
                                    i,
                                    key,
                                    professionalBackgroundCopy[key]
                                  );
                                });

                                setEdit(false);
                              }}
                            >
                              Confirm
                            </button>
                          </div>
                          <div>
                            <button
                              onClick={(e) => {
                                setEdit(false);
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
                <a
                  onClick={(e) => {
                    setEdit(true);
                    seteditId(7);
                    setEditIndex(i);
                    setProfessionalBackgroundCopy({ ...experience });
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
