import React from 'react'
import PropTypes from "prop-types";


const VideoComponent = ({embedId }) => (
  <>
  <div className=" md:hidden sm:block ">
  <iframe
        width="300"
        height="250"
        src={`https://www.youtube.com/embed/${embedId}`}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="NerdwareTech"
      />
  </div>
    <div className="mx-auto hidden md:block">
     
        <iframe
        width="450"
        height="250"
        src={`https://www.youtube.com/embed/${embedId}`}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="NerdwareTech"
      />
     
   
  



  </div>
  </>
     
);
VideoComponent.propTypes = {
    embedId: PropTypes.string.isRequired
  };

export default VideoComponent;

