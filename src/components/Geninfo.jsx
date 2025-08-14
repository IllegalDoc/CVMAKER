import { useState } from "react";
import { Cropper } from "react-cropper";
import "cropperjs/dist/cropper.css";
import { useRef } from "react";

export default function Geninfo({
  persongenInfo,
  setPersongenInfo,
  personPic,
  updatePic,
  onNext,
}) {
  const cropperRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [ShowCropper, SetShowCropper] = useState(false);
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    SetShowCropper(true);
  };

  function checkValidity() {
    let isValid = true;
    if (persongenInfo.name.length < 3 || persongenInfo.name.length > 15) {
      const message = "Name too short or too long ";
      document.querySelector(".name").setCustomValidity(message);
      document.querySelector(".name").reportValidity();
      isValid = false;
    }
    if (
      persongenInfo.lastname.length < 3 ||
      persongenInfo.lastname.length > 15
    ) {
      const message = "Name too short or too long ";
      document.querySelector(".lastname").setCustomValidity(message);
      document.querySelector(".lastname").reportValidity();
      isValid = false;
    }
    if (persongenInfo.age < 15 || persongenInfo.age > 110) {
      const message = "Correct your Age please.";
      document.querySelector(".age").setCustomValidity(message);
      document.querySelector(".age").reportValidity();
      isValid = false;
    }
    if (persongenInfo.phone.length > 12 || persongenInfo.phone.length < 8) {
      const message = "Phone number Too long or too short";
      document.querySelector(".phone").setCustomValidity(message);
      document.querySelector(".phone").reportValidity();
      isValid = false;
    }
    if (persongenInfo.address.length > 30 || persongenInfo.address.length < 7) {
      const message = "Wrong Address";
      document.querySelector(".address").setCustomValidity(message);
      document.querySelector(".address").reportValidity();
      isValid = false;
    }
    return isValid;
  }
  return (
    <ul>
      <li>
        <label htmlFor="name">Name :</label>{" "}
        <input
          className="name"
          id="name"
          type="text"
          required
          minLength={3}
          maxLength={15}
          value={persongenInfo.name}
          placeholder="Your name here"
          onChange={(e) => setPersongenInfo("name", e.target.value)}
        />
      </li>
      <li>
        <label htmlFor="lastname">Last Name :</label>
        <input
          id="lastname"
          className="lastname"
          required
          maxLength={15}
          value={persongenInfo.lastname}
          type="text"
          onChange={(e) => setPersongenInfo("lastname", e.target.value)}
          placeholder="Your last name here"
        />
      </li>
      <li>
        <label htmlFor="age">Age : </label>
        <input
          id="age"
          value={persongenInfo.age}
          type="number"
          min={15}
          className="age"
          max={110}
          placeholder="Your Age"
          onChange={(e) => setPersongenInfo("age", e.target.value)}
        />
      </li>
      <li>
        <label htmlFor="Phone">Phone : </label>
        <input
          id="Phone"
          value={persongenInfo.phone}
          type="number"
          className="phone"
          placeholder="Your Phone number"
          onChange={(e) => setPersongenInfo("phone", e.target.value)}
        />
      </li>
      <li>
        <label htmlFor="address">Address : </label>
        <input
          id="address"
          type="text"
          className="address"
          value={persongenInfo.address}
          placeholder="Your address "
          onChange={(e) => setPersongenInfo("address", e.target.value)}
        />
      </li>
      <li>
        <label htmlFor="picture">Your CV Picture : </label>
        <input
          type="file"
          id="picture"
          accept="image/*"
          onChange={(e) => {
            handleFileChange(e);
          }}
          className="picture"
        />
      </li>
      <li>
        <button
          onClick={(e) => {
            e.preventDefault();
            if (checkValidity(e)) {
              onNext(e);
            }
          }}
        >
          Next
        </button>
        {ShowCropper && previewUrl && (
          <Cropper
            className="cropper"
            src={previewUrl}
            style={{ height: 400, width: "100%" }}
            initialAspectRatio={1}
            aspectRatio={1}
            guides={false}
            viewMode={1}
            responsive={true}
            background={false}
            autoCropArea={1}
            ref={cropperRef}
          />
        )}
        {ShowCropper && previewUrl && (
          <button
            type="button"
            onClick={() => {
              const cropper = cropperRef.current?.cropper;
              if (cropper) {
                cropper.getCroppedCanvas().toBlob((blob) => {
                  updatePic(blob);
                  SetShowCropper(false);
                });
              }
            }}
          >
            Confirm Crop
          </button>
        )}{" "}
      </li>
    </ul>
  );
}
