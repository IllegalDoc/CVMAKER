import { useState } from "react";
import { personBlank } from "./persondata.js";
import Geninfo from "./Geninfo.jsx";
import AcademicInfo from "./AcademicInfo.jsx";
import ProInfo from "./ProInfo.jsx";
import { motion, AnimatePresence } from "framer-motion";
import ReviewInfo from "./ReviewInfo.jsx";
import checkValidity from "./checkValidity.js";
export default function CvApp() {
  const [person, setPerson] = useState(personBlank);
  const [step, setStep] = useState(0);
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

  const variants = {
    enter: { opacity: 0, x: 50 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
  };

  const steps = [
    <Geninfo
      persongenInfo={person.generalinfo}
      setPersongenInfo={updateGenInfo}
      personPic={person.profilepicture}
      updatePic={updatePic}
      checkValidity={checkValidity}
      onNext={() => setStep(1)}
    />,
    <AcademicInfo
      personAcadInfo={person.academicBackground}
      updateAcadInfo={updateAcadinfo}
      setPersonAcadInfo={(newAcad) =>
        setPerson((prev) => ({ ...prev, academicBackground: newAcad }))
      }
      checkValidity={checkValidity}
      onNext={() => setStep(2)}
    />,
    <ProInfo
      PersonProInfo={person.professionalBackground}
      updateProInfo={updateProInfo}
      setPersonProInfo={(newPro) =>
        setPerson((prev) => ({ ...prev, professionalBackground: newPro }))
      }
      checkValidity={checkValidity}
      onNext={() => setStep(3)}
    />,
    <ReviewInfo
      Person={person}
      updateGeninfo={updateGenInfo}
      updateAcadinfo={updateAcadinfo}
      checkValidity={checkValidity}
      updateProinfo={updateProInfo}
      onNext={() => setStep(4)}
    />,
  ];

  return (
    <div style={{ position: "relative", width: "100%", minHeight: "300px" }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.4 }}
          style={{ position: "relative", width: "100%" }}
        >
          {steps[step]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
