import { useState } from "react";
import DegreeForm from "./DegreeForm";

export default function AcademicInfo({
  personAcadInfo,
  updateAcadInfo,
  setPersonAcadInfo,
  onNext,
  checkValidity,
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
              if (
                checkValidity(
                  "Academic",
                  personAcadInfo[currentIndex],
                  isCurrentlyStudying
                )
              ) {
                addNewDiploma(e);
              }
            }}
            disabled={personAcadInfo.length >= 3}
          >
            Add another Diploma
          </button>
          <button
            onClick={(e) => {
              if (
                checkValidity(
                  "Academic",
                  personAcadInfo[currentIndex],
                  isCurrentlyStudying
                )
              ) {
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
