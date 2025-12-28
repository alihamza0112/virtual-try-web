import Link from 'next/link';
import Image from 'next/image';

export default function Custom404() {
  return (
    <div className="h-screen w-full flex flex-col justify-center items-center bg-white">
      <Image
        src="/virtual-try/logo.png" // Adjust to your logo path
        alt="Virtual Try Logo"
        width={120}
        height={120}
        className="mb-6"
      />
      <h1 className="text-6xl font-extrabold text-[#8021a3] mb-4">404</h1>
      <p className="text-gray-700 text-lg mb-8">
        Oops! The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link href="/">
        <a className="text-white bg-[#8021a3] px-6 py-3 rounded-lg hover:bg-purple-700 transition duration-300">
          Go Back Home
        </a>
      </Link>
    </div>
  );
}
