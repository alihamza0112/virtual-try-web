import React, { useState, useEffect, useRef } from 'react';

function ProductDetails({ product }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [buttonVisible, setButtonVisible] = useState(true);

  useEffect(() => {
    const loadScript = () => {
      setLoading(true);
      const script = document.createElement('script');
      script.src = "https://tryonglasses.netlify.app";
      script.async = true;

      script.onload = () => {
        setIsLoaded(true);
        setLoading(false);
        setError(null);
      };

      script.onerror = () => {
        setError('Failed to load the script.');
        setLoading(false);
      };

      document.body.appendChild(script);

      return () => document.body.removeChild(script);
    };

    loadScript();
  }, []);



  const [isModalPresent, setIsModalPresent] = useState(false);
  const observerRef = useRef(null);

  useEffect(() => {
    // Function to check the modal presence initially and set state
    const checkModalPresence = () => {
      const modal = document.querySelector('.react-responsive-modal-root') !== null;
      if (modal) {
        setIsModalPresent(false);
      }
    };

    // Set up the MutationObserver
    observerRef.current = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === 'childList') {
          checkModalPresence(); // Re-check modal presence after any DOM changes
        }
      }
    });

    // Observe the entire document body for changes in child elements
    observerRef.current.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Initial check for modal presence
    checkModalPresence();

    // Clean up function to disconnect the observer
    return () => observerRef.current.disconnect();
  }, []);


  const handleVirtualTryOnClick = async (imageArray, threeDArray) => {
    setButtonVisible(false);
    setLoading(true); // Set loading to true as soon as the button is clicked
    setIsModalPresent(true);

    const parentDiv = document.getElementById(product.id);
    const rootElement = document.createElement('div');
    rootElement.id = 'virtual_tryon_glasses';
    parentDiv.appendChild(rootElement);

    const cleanup = () => {
      parentDiv.removeChild(rootElement);
      setButtonVisible(true);
      setLoading(false); // Set loading to false after everything is done


    };

    if (isLoaded) {
      try {
        console.log("Function is Loaded");

        testNow(imageArray, threeDArray);

      } catch (e) {
        console.error('Error executing the function.', e);
      } finally {
        cleanup(); // Ensure cleanup is always called
      }
    } else {
      console.log("Script not loaded yet or load failed.");
      cleanup();
    }


  };



  return (
    <div className="flex flex-col justify-between h-full text-center">
      <div>
        <div>
        </div>
        <h2 className="text-xl font-bold mb-4">{product.title}</h2>
        <p className="mb-4">{product.description}</p>
        <div className="grid grid-cols-2 gap-4 mb-4">
          {product.images.map((image, index) => (
            <div key={index} className="border p-2">
              <img
                src={image}
                alt={`Product-${product.id}-${index}`}
                className="object-contain w-full h-full"
              />
            </div>
          ))}
        </div>
      </div>
      <div id={product.id} className="text-center mt-auto">
        {buttonVisible && (
          <button
            disabled={loading}
            className="mt-4 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-full mx-auto block"
            onClick={() => handleVirtualTryOnClick(product.imageArray, product.threeDArray)}
          >
            {loading
              ? 'Loading...'
              : isModalPresent
                ? 'Modal Loading...'
                : product.buttonText}
          </button>
        )}
        {error && <div className="text-red-500 mt-2">{error}</div>}
      </div>
    </div>
  );
}

function StoreInfo() {
  const products = [
    {
      id: 1,
      title: 'Classic Black Glasses',
      description: 'Timeless black optical glasses that complement a variety of personal styles.',
      images: ['/images/Demo/Product4/image2_new.png', '/images/Demo/Product4/image1_new.png'],
      imageArray: [],
      threeDArray: ['/images/Demo/Product4/scene.glb'],
      buttonText: '3D Virtual Try',
    },
    {
      id: 2,
      title: 'Black Eyeglasses',
      description: 'Minimalist and sleek, these black eyeglasses offer a timeless look.',
      images: ['/images/Demo/product5/image1.png', '/images/Demo/product5/image2.png'],
      imageArray: [],
      threeDArray: ['/images/Demo/product5/scene.glb'],
      buttonText: '3D Virtual Try',
    },
    {
      id: 3,
      title: 'Colorful Sunglasses',
      description: 'Vibrant sunglasses inspired by 1950s designs for a modern yet classic look.',
      images: ['/images/Demo/Product2/image6.png', '/images/Demo/Product2/sunglasses.png'],
      imageArray: ['/images/Demo/Product2/sunglasses.png'],
      threeDArray: [],
      buttonText: '2D Virtual Try',
    },
    {
      id: 4,
      title: 'OVVA Glasses',
      description: 'Sleek and modern optical glasses for the contemporary individual.',
      images: ['/images/Demo/Product3/blue_1.png', '/images/Demo/Product3/pine_2.png'],
      imageArray: ['/images/Demo/Product3/Blue_VT.png', '/images/Demo/Product3/Pine_VT.png', '/images/Demo/Product3/gray_VT.png'],
      threeDArray: [],
      buttonText: '2D Virtual Try',
    },
  ];

  return (
    <div className="bg-white mt-10">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product, index) => (
          <div
            key={product.id + index}
            className="bg-white border-2 border-[#8021a3] rounded-lg p-8 shadow-lg h-full flex"
          >
            <ProductDetails product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default StoreInfo;
