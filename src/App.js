// import './App.css';
// import React from 'react';

// import image from ".images/b432e3a121bc8f87e20c2dfdf666f310.0000000.jpg"

// function WelcomeCard () {
//   let userName = "ashik";
//   console.log("React app started");

//   return (
//     <div className="d-flex justify-content-center align-items-center bg-light">
//       <div className="card text-center p-4 shadow" style={{ width: '400px',height:'600px' }}>
//         <h2 style={{ color: '#007bff', fontWeight: 'bold' }}>
//           Welcome to React Learning, {userName}
//         </h2>
//         <img
//           src={image}
//           alt="Internal"
//           className="img-fluid my-3"
//           style={{ width: '300px' }}
//         />
//         <img
//           src="https://tse3.mm.bing.net/th/id/OIP.U_VJuupQohwnzXcKMztqWgHaEo?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3"
//           alt="External"
//           className="img-fluid mb-3"
//           style={{ width: '300px' }}
//         />
//         <p className="text-muted">
//           This is your first card with images and styles!
//         </p>
//       </div>
//     </div>
//   );
// };

// export default WelcomeCard;
import './App.css';
import React from 'react';
import image from "./images/b432e3a121bc8f87e20c2dfdf666f310.0000000.jpg"
function ProfileCard() {
  const name = "ashikmuhammed";
  const description = "1234567890-qwertyuioasdfghjklzxcvbnm.";

  const cardStyle = {
    border: '2px solid #007bff',
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '10px',
    width: '300px',
    textAlign: 'center'
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div style={cardStyle}>
        <h3>{name}</h3>
        <p>{description}</p>
        <img
          src={image}
          alt="Internal Profile"
          className="img-fluid mb-3"
          style={{ width: '150px', borderRadius: '50%' }}
        />
      </div>
    </div>
  );
};
export default ProfileCard;