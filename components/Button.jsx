import React from 'react';
import '../styles/Button.css';

function Button() {
  return (
    <div className="button-container">
      <a
        href="https://www.facebook.com/jstmesekey"
        target="_blank"
        rel="noopener noreferrer"
        className="profile-button"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
          alt="Facebook"
          className="social-logo"
        />
      </a>
      <a
        href="https://www.instagram.com/jstm_sekey/"
        target="_blank"
        rel="noopener noreferrer"
        className="profile-button"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
          alt="Instagram"
          className="social-logo"
        />
      </a>
      <a
        href="https://github.com/SekeyPerino08"
        target="_blank"
        rel="noopener noreferrer"
        className="profile-button"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg"
          alt="GitHub"
          className="social-logo"
        />
      </a>
    </div>
  );
}

export default Button;