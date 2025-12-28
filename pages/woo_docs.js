import Head from "next/head";
import Image from "next/image";
import { UserLayout } from "../layouts/user-layout";

const Documentation = () => {
  return (
    <div className="bg-white">
      <Head>
        <title>Tryon Glasses Setup Documentation | Virtual Try</title>
        <meta name="description" content="Step-by-step documentation for setting up Tryon Glasses on WooCommerce" />
        <link rel="icon" href="/virtual-try/logo.png" />
      </Head>

      <div className="container mx-auto px-5 py-10">
        <h1 className="text-4xl font-bold text-center mb-8">
          Setting up Tryon Glasses on WooCommerce
        </h1>

        {/* Step 1 */}
        <div className="bg-white-50 shadow-md rounded-lg p-6 mb-10">
          <h2 className="text-2xl font-bold text-center mb-4">
            Step 1 - Firebase Project Setup
          </h2>
          <ul className="list-disc pl-6 mb-4">
            <li>Access the Firebase Console and log in with your Google account.</li>
            <li>Create a New Project: Click &quot;Add project&quot;, provide a project name, and disable Google Analytics.</li>
            <li>Initialize Firestore and Set Up Firebase Storage.</li>
          </ul>
          <div className="text-center">
            <iframe
              className="w-full lg:w-3/4 h-64 mx-auto mb-4"
              src="https://www.youtube.com/embed/YBGKhFLpSoU"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-white-50 shadow-md rounded-lg p-6 mb-10">
          <h2 className="text-2xl font-bold text-center mb-4">
            Step 2 - API Key and Project Access
          </h2>
          <ul className="list-disc pl-6 mb-4">
            <li>
              Configuration Settings: Click the gear icon next to &quot;Project Overview&quot;, then select &quot;Project settings.&quot;
            </li>
            <li>
              API Key: Find the Firebase SDK snippet under &quot;Your apps&quot;, select &quot;Config&quot;, or locate your
              `firebaseConfig` object.
            </li>
          </ul>
          <div className="text-center">
            <iframe
              className="w-full lg:w-3/4 h-64 mx-auto mb-4"
              src="https://www.youtube.com/embed/nDDKcJhyOYs"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white-50 shadow-md rounded-lg p-6 mb-10">
          <h2 className="text-2xl font-bold text-center mb-4">
            Step 3 - Google Cloud Storage Configuration
          </h2>
          <ul className="list-disc pl-6 mb-4">
            <li>Visit the <a href="https://cloud.google.com/storage" className="font-bold text-[#8021a3] hover:underline">Google Cloud Console</a>.</li>
            <li>
              Create a CORS JSON file to configure cross-origin requests by running: 
              <code> gsutil cors set cors.json gs://your-bucket-name</code>.
            </li>
          </ul>
          <div className="text-center">
            <iframe
              className="w-full lg:w-3/4 h-64 mx-auto mb-4"
              src="https://www.youtube.com/embed/S5vgIIQlk"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Step 4 */}
        <div className="bg-white-50 shadow-md rounded-lg p-6 mb-10">
          <h2 className="text-2xl font-bold text-center mb-4">
            Step 4 - Add API Keys to Tryon Glasses
          </h2>
          <p className="mb-4">
            Transfer the information from the FirebaseConfig object to the settings of Tryon Glasses.
          </p>
          <div className="text-center">
            <iframe
              className="w-full lg:w-3/4 h-64 mx-auto mb-4"
              src="https://www.youtube.com/embed/XcwlJGc8ZzU"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Optional */}
        <div className="bg-white-50 shadow-md rounded-lg p-6 mb-10">
          <h2 className="text-2xl font-bold text-center mb-4">
            Optional - Database Initiation Fix
          </h2>
          <p className="mb-4">
            Should you encounter the error &quot;this project is set up to use Cloud Firestore in Datastore mode&quot;, follow the steps in this video to resolve the issue.
          </p>
          <div className="text-center">
            <iframe
              className="w-full lg:w-3/4 h-64 mx-auto mb-4"
              src="https://www.youtube.com/embed/avvYDf1lhuk"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-6">
          <p className="text-gray-700">
            For more help or troubleshooting, please reach out to us at <a href="mailto:help@virtualtry.shop" className="font-bold text-[#8021a3] hover:underline">help@virtualtry.shop</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

Documentation.getLayout = (page) => <UserLayout>{page}</UserLayout>;

export default Documentation;
