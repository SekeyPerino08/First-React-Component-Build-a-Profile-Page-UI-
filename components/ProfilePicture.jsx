import React from 'react';
import '../styles/ProfilePicture.css';

function ProfilePicture() {
  return (
    <div className="profile-picture-container">
      <img
        src="https://scontent.fceb2-1.fna.fbcdn.net/v/t51.82787-15/526976034_17896574076270685_7741659669686743055_n.webp?stp=dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeG1BtVCYxfBVgVfENehGFI9Auy9cdxM9vUC7L1x3Ez29eK-002dLtwLvcnvolpaLiWl27sQbXcHZXDI34N2NQxW&_nc_ohc=M1UmMVFLVlEQ7kNvwGAHQR8&_nc_oc=AdkQWUw7DEoau2dLFEj5PR1cE6Wq1RGCxK79Ngh4iqFw3zFNgbHIPPYqPmZFXTcXao8&_nc_zt=23&_nc_ht=scontent.fceb2-1.fna&_nc_gid=VZudpw6bqyp9wuUE3OTa4w&oh=00_AfXENARyJvTL0MDOQTszkfFZH-TAM6Cf6SD5Jqr2DZnGyg&oe=68981765"
        alt="Profile"
        className="profile-picture"
      />
    </div>
  );
}

export default ProfilePicture;