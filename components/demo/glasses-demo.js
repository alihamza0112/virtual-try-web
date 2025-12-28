import Head from 'next/head';
import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types';

const VirtualTryOn = ({ pageTitle }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    mounted && (
      <Fragment>
        <Head>
          <title>{pageTitle}</title>
        </Head>
        <div className="bg-white w-full relative overflow-hidden">
          <div className="container mx-auto py-12 px-4 text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Try-On Glasses Demo</h2>
            <p className="text-lg text-gray-600 mb-8">
              Experience how the Virtual Try-On feature works with your camera. Try it below:
            </p>
            <div className="relative pt-[56.25%] mb-12 bg-gray-100 rounded-lg overflow-hidden shadow-md">
              {/* Embed your Virtual Try-On demo here */}
              <iframe
                src="https://your-virtual-try-on-demo-url.com"
                title="Virtual Try-On Glasses Demo"
                className="absolute top-0 left-0 w-full h-full"
                frameBorder="0"
                allow="camera; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </Fragment>
    )
  );
};

VirtualTryOn.propTypes = {
  pageTitle: PropTypes.string.isRequired,
};

export default VirtualTryOn;
