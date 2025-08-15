import { useState } from "react";

export default function ProInfo({
  PersonProInfo,
  updateProInfo,
  setPersonProInfo,
  onNext,
  checkValidity,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCurrentlyWorking, setWorking] = useState(false);

  function addNewExperience() {
    if (PersonProInfo.length < 3) {
      setPersonProInfo([
        ...PersonProInfo,
        {
          title: "",
          company: "",
          startYear: "",
          endYear: "",
        },
      ]);
      setCurrentIndex(PersonProInfo.length);
    }
  }
  return (
    <ul>
      <li>
        <label htmlFor="title">Title : </label>
        <input
          type="text"
          id="title"
          className="title"
          value={PersonProInfo[currentIndex].title}
          placeholder="Title of your Job"
          onChange={(e) => {
            updateProInfo(currentIndex, "title", e.target.value);
          }}
        />
      </li>
      <li>
        <label htmlFor="company">Company :</label>
        <input
          type="text"
          className="company"
          id="company"
          value={PersonProInfo[currentIndex].company}
          placeholder="Company name"
          onChange={(e) => {
            updateProInfo(currentIndex, "company", e.target.value);
          }}
        />
      </li>
      <li>
        <label htmlFor="startYear">Starting Year :</label>
        <input
          type="number"
          className="startYear"
          id="startYear"
          value={PersonProInfo[currentIndex].startYear}
          onChange={(e) => {
            updateProInfo(currentIndex, "startYear", e.target.value);
          }}
        />
      </li>
      <li>
        <input
          type="checkbox"
          onChange={(e) => {
            setWorking(e.target.checked);
          }}
        />
        I Still Work There
      </li>
      {!isCurrentlyWorking && (
        <li>
          <label htmlFor="endYear">Ending Year :</label>
          <input
            type="number"
            className="endYear"
            id="endYear"
            value={PersonProInfo[currentIndex].endYear}
            onChange={(e) => {
              updateProInfo(currentIndex, "endYear", e.target.value);
            }}
          />
        </li>
      )}

      <li>
        <button>Previous</button>
        <button
          disabled={PersonProInfo.length >= 3}
          onClick={(e) => {
            if (
              checkValidity(
                "Professional",
                PersonProInfo[currentIndex],
                isCurrentlyWorking
              )
            ) {
              addNewExperience(e);
            }
          }}
        >
          Add Another experience
        </button>
        <button
          onClick={(e) => {
            if (
              checkValidity(
                "Professional",
                PersonProInfo[currentIndex],
                isCurrentlyWorking
              )
            ) {
              onNext(e);
            }
          }}
        >
          Next
        </button>
      </li>
    </ul>
  );
}
