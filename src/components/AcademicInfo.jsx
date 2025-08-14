import { useState } from "react";
import DegreeForm from "./DegreeForm";

export default function AcademicInfo({
  personAcadInfo,
  updateAcadInfo,
  setPersonAcadInfo,
  onNext,
}) {
  const [isCurrentlyStudying, setStudying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  function addNewDiploma() {
    if (personAcadInfo.length < 3) {
      setPersonAcadInfo([
        ...personAcadInfo,
        {
          DegreeType: "",
          Level: "",
          title: "",
          Institution: "",
          startYear: "",
          endYear: "",
        },
      ]);

      setCurrentIndex(personAcadInfo.length);
    }
  }
  function updateField(fieldName, value) {
    updateAcadInfo(currentIndex, fieldName, value);
  }
  function checkValidity() {
    let isValid = true;
    if (
      personAcadInfo[currentIndex].title.length < 3 ||
      personAcadInfo[currentIndex].title.length > 25
    ) {
      const message = "Title too short or too long";

      document.querySelector(".title").setCustomValidity(message);
      document.querySelector(".title").reportValidity();
      isValid = false;
    }
    if (
      personAcadInfo[currentIndex].Institution.length < 3 ||
      personAcadInfo[currentIndex].Institution.length > 25
    ) {
      const message = "institution name too short or too long";

      document.querySelector(".institution").setCustomValidity(message);
      document.querySelector(".institution").reportValidity();
      isValid = false;
    }
    if (
      personAcadInfo[currentIndex].startYear < 1960 ||
      personAcadInfo[currentIndex].startYear > 2025
    ) {
      const message = "Please give a year between 1960 and 2025";

      document.querySelector(".startYear").setCustomValidity(message);
      document.querySelector(".startYear").reportValidity();
      isValid = false;
    }
    if (
      personAcadInfo[currentIndex].endYear < 1960 ||
      personAcadInfo[currentIndex].endYear > 2025
    ) {
      if (!isCurrentlyStudying) {
        const message = "Please give a year between 1960 and 2025";
        console.log(isCurrentlyStudying);
        document.querySelector(".endYear").setCustomValidity(message);
        document.querySelector(".endYear").reportValidity();
        isValid = false;
      }
    }
    return isValid;
  }
  return (
    <ul>
      <li>
        <label htmlFor="type">Degree type :</label>
        <select
          className="typeopt"
          id="type"
          value={personAcadInfo[currentIndex].DegreeType}
          onChange={(e) => {
            updateAcadInfo(currentIndex, "DegreeType", e.target.value);
          }}
        >
          {" "}
          <option value="">-</option>
          <option value="Academic">Academic Degree</option>
          <option value="Professional">Professional Degree</option>
          <option value="Certificate">Certificate</option>
        </select>
      </li>
      {personAcadInfo[currentIndex].DegreeType !== "" && (
        <DegreeForm
          DegreeType={personAcadInfo[currentIndex].DegreeType}
          formData={personAcadInfo[currentIndex]}
          updateField={updateField}
          isCurrentlyStudying={isCurrentlyStudying}
          setStudying={setStudying}
        />
      )}
      {personAcadInfo[currentIndex].DegreeType !== "" && (
        <li>
          <button>Previous</button>
          <button
            onClick={(e) => {
              if (checkValidity(e)) {
                addNewDiploma(e);
              }
            }}
            disabled={personAcadInfo.length >= 3}
          >
            Add another Diploma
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
      )}
    </ul>
  );
}
