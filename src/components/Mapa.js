import React from 'react';

const Mapa = () => {
  return (
    <div className="mapa-container">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3755.7722905367286!2d-65.72525052495547!3d-19.72231648161996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93f9496a0bdd1845%3A0xc0e3c5bfa1ecf8fc!2sOPERACION%20CACHI%20TAMBO!5e0!3m2!1ses-419!2sbo!4v1752022400494!5m2!1ses-419!2sbo"
        width="300"
        height="160"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
title="Mapa Ubicación"
      ></iframe>
    </div>
  );
};

export default Mapa;