import Image from "next/image";
import Link from "next/link";

function BlogCardComponent({ item }) {
  return (
    <>
      <div>
        <Image
          className="object-contain"
          src={item.image}
          width="200"
          height="180"
          layout="responsive"
          alt=""
        />
      </div>

      <div>
        <h5 className="mb-2 text-2xl font-bold tracking-tight text-[#032E42]  ">
          {item.title}
        </h5>
        <p className="text-gray-700 text-base mb-2 text-justify">
          {item.description}
        </p>
        <Link href={`/Blogs/${item.id}`}>
          <div>
            <button className="flex items-center justify-center mt-2 w-full bg-[#F36B22] rounded-md transition ease-in-out delay-150  hover:-translate-y-1   duration-300  hover:bg-[#FF7525] text-white font-bold py-3 px-4">
              {item.buttonText}
              <div className="h-5 ml-2">{item.icon}</div>
            </button>
          </div>
        </Link>
      </div>
    </>
  );
}

export default BlogCardComponent;
