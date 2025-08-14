import { useState } from "react";

export default function ProInfo({
  PersonProInfo,
  updateProInfo,
  setPersonProInfo,
  onNext,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCurrentlyWorking, setWorking] = useState(false);
  function checkValidity() {
    let isValid = true;
    if (
      PersonProInfo[currentIndex].title.length < 3 ||
      PersonProInfo[currentIndex].title.length > 25
    ) {
      const message = "Title too short or too long";

      document.querySelector(".title").setCustomValidity(message);
      document.querySelector(".title").reportValidity();
      isValid = false;
    }
    if (
      PersonProInfo[currentIndex].company.length < 3 ||
      PersonProInfo[currentIndex].company.length > 25
    ) {
      const message = "Company name too short or too long";

      document.querySelector(".company").setCustomValidity(message);
      document.querySelector(".company").reportValidity();
      isValid = false;
    }
    if (
      PersonProInfo[currentIndex].startYear < 1960 ||
      PersonProInfo[currentIndex].startYear > 2025
    ) {
      const message = "Please give a year between 1960 and 2025";

      document.querySelector(".startYear").setCustomValidity(message);
      document.querySelector(".startYear").reportValidity();
      isValid = false;
    }
    if (
      PersonProInfo[currentIndex].endYear < 1960 ||
      PersonProInfo[currentIndex].endYear > 2025
    ) {
      if (!isCurrentlyWorking) {
        const message = "Please give a year between 1960 and 2025";
        console.log(isCurrentlyWorking);
        document.querySelector(".endYear").setCustomValidity(message);
        document.querySelector(".endYear").reportValidity();
        isValid = false;
      }
    }
    return isValid;
  }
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
            if (checkValidity(e)) {
              addNewExperience(e);
            }
          }}
        >
          Add Another experience
        </button>
        <button
          onClick={(e) => {
            if (checkValidity(e)) {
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
