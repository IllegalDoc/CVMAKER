export default function checkValidity(value, data, isCurrently) {
  let isValid = true;
  if (value === "General") {
    if (data.name.length < 3 || data.name.length > 15) {
      const message = "Name too short or too long ";
      document.querySelector(".name").setCustomValidity(message);
      document.querySelector(".name").reportValidity();
      isValid = false;
    }
    if (data.lastname.length < 3 || data.lastname.length > 15) {
      const message = "Name too short or too long ";
      document.querySelector(".lastname").setCustomValidity(message);
      document.querySelector(".lastname").reportValidity();
      isValid = false;
    }
    if (data.age < 15 || data.age > 110) {
      const message = "Correct your Age please.";
      document.querySelector(".age").setCustomValidity(message);
      document.querySelector(".age").reportValidity();
      isValid = false;
    }
    if (data.phone.length > 12 || data.phone.length < 8) {
      const message = "Phone number Too long or too short";
      document.querySelector(".phone").setCustomValidity(message);
      document.querySelector(".phone").reportValidity();
      isValid = false;
    }
    if (data.address.length > 30 || data.address.length < 7) {
      const message = "Wrong Address";
      document.querySelector(".address").setCustomValidity(message);
      document.querySelector(".address").reportValidity();
      isValid = false;
    }
    return isValid;
  } else if (value === "Academic") {
    if (data.title.length < 3 || data.title.length > 25) {
      const message = "Title too short or too long";

      document.querySelector(".title").setCustomValidity(message);
      document.querySelector(".title").reportValidity();
      isValid = false;
    }
    if (data.Institution.length < 3 || data.Institution.length > 25) {
      const message = "Institution name too short or too long";

      document.querySelector(".institution").setCustomValidity(message);
      document.querySelector(".institution").reportValidity();
      isValid = false;
    }
    if (data.startYear < 1960 || data.startYear > 2025) {
      const message = "Please give a year between 1960 and 2025";

      document.querySelector(".startYear").setCustomValidity(message);
      document.querySelector(".startYear").reportValidity();
      isValid = false;
    }
    if (data.endYear < 1960 || data.endYear > 2025) {
      if (!isCurrently) {
        const message = "Please give a year between 1960 and 2025";
        console.log(isCurrently);
        document.querySelector(".endYear").setCustomValidity(message);
        document.querySelector(".endYear").reportValidity();
        isValid = false;
      }
    }
    return isValid;
  } else {
    if (data.title.length < 3 || data.title.length > 25) {
      const message = "Title too short or too long";

      document.querySelector(".title").setCustomValidity(message);
      document.querySelector(".title").reportValidity();
      isValid = false;
    }
    if (data.company.length < 3 || data.company.length > 25) {
      const message = "Company name too short or too long";

      document.querySelector(".company").setCustomValidity(message);
      document.querySelector(".company").reportValidity();
      isValid = false;
    }
    if (data.startYear < 1960 || data.startYear > 2025) {
      const message = "Please give a year between 1960 and 2025";

      document.querySelector(".startYear").setCustomValidity(message);
      document.querySelector(".startYear").reportValidity();
      isValid = false;
    }
    if (data.endYear < 1960 || data.endYear > 2025) {
      if (!isCurrently) {
        const message = "Please give a year between 1960 and 2025";
        console.log(isCurrently);
        document.querySelector(".endYear").setCustomValidity(message);
        document.querySelector(".endYear").reportValidity();
        isValid = false;
      }
    }
    return isValid;
  }
}
