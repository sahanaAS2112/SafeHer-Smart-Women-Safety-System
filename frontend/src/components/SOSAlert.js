import axios from "axios";

const SOSAlert = () => {
  
  const sendSOS = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!navigator.geolocation) {
      alert("Location not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };

          await axios.post("http://localhost:5000/api/sos/create", {
            userId: user?.phone,
            location,
          });

          alert("🚨 SOS SENT SUCCESSFULLY");
        } catch (err) {
          console.log(err);
          alert("SOS Failed");
        }
      },
      (error) => {
        console.log(error);
        alert("Location permission denied");
      }
    );
  };

  return { sendSOS };
};

export default SOSAlert;