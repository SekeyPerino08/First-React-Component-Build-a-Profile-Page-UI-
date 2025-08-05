import React from 'react';
import ProfilePicture from './ProfilePicture';
import AboutMe from './AboutMe';
import Skills from './Skills';
import Button from './Button';
import '../styles/Profile.css';

function Profile() {
  return (
    <div className="profile-container">
      <ProfilePicture />
      <AboutMe />
      <Skills />
      <Button />
    </div>
  );
}

export default Profile;