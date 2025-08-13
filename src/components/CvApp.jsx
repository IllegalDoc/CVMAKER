import { useState } from "react";
import { personBlank } from "./persondata.js";
import Geninfo from "./Geninfo.jsx";
import AcademicInfo from "./AcademicInfo.jsx";
import ProInfo from "./ProInfo.jsx";

export default function CvApp() {
  const [person, setPerson] = useState(personBlank);
  console.log(person);
  function updateGenInfo(type, value) {
    setPerson((prevPerson) => ({
      ...prevPerson,
      generalinfo: {
        ...prevPerson.generalinfo,
        [type]: value,
      },
    }));
  }
  function updateAcadinfo(currentIndex, type, value) {
    setPerson((prevPerson) => ({
      ...prevPerson,
      academicBackground: prevPerson.academicBackground.map((item, i) => {
        if (i === currentIndex) {
          return {
            ...item,
            [type]: value,
          };
        } else {
          return { ...item };
        }
      }),
    }));
  }
  function updatePic(value) {
    setPerson((prevPerson) => ({
      ...prevPerson,
      profilepicture: value,
    }));
    console.log(person);
  }
  function updateProInfo(currentIndex, type, value) {
    setPerson((prevPerson) => ({
      ...prevPerson,
      professionalBackground: prevPerson.professionalBackground.map(
        (item, i) => {
          if (i === currentIndex) {
            return {
              ...item,
              [type]: value,
            };
          } else return { ...item };
        }
      ),
    }));
  }

  return (
    <>
      <ProInfo
        PersonProInfo={person.professionalBackground}
        updateProInfo={updateProInfo}
        setPersonProInfo={(newProfessionalBackground) =>
          setPerson((prevPerson) => ({
            ...prevPerson,
            professionalBackground: newProfessionalBackground,
          }))
        }
      />
      {/* <Geninfo
        persongenInfo={person.generalinfo}
         
        setPersongenInfo={updateGenInfo}
        personPic={person.profilepicture}
        updatePic={updatePic}
      /> */}

      {/* <AcademicInfo
        personAcadInfo={person.academicBackground}
        updateAcadInfo={updateAcadinfo}
        setPersonAcadInfo={(newAcademicBackground) =>
          setPerson((prevPerson) => ({
            ...prevPerson,
            academicBackground: newAcademicBackground,
          }))
        }
      ></AcademicInfo> */}
    </>
  );
}
