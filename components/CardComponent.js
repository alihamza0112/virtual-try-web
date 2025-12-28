import Image from "next/image";
import Link from "next/link";

function CardComponent({ cardItems, Icon }) {
  return (
    <div className=" px-10 gap-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3  flex-wrap justify-center  sticky">
      {cardItems.map((item) => (
        <div
          key={item.id}
          className="pb-5 bg-white rounded-lg border border-gray-200 shadow-md lg:shadow-2xl px-3 cursor-pointer transition duration-200 ease-in transform sm:hover:scale-105 hover: z-50"
        >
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
            {/* <Link href={item.url}>
              <div>
                <button className="flex items-center justify-center mt-2 w-full bg-[#F36B22] rounded-md transition ease-in-out delay-150  hover:-translate-y-1   duration-300  hover:bg-[#FF7525] text-white font-bold py-3 px-4">
                  {item.buttonText}
                  <Icon className="h-5 ml-2" />
                </button>
              </div>
            </Link> */}
          </div>
        </div>
      ))}
    </div>
  );
}

export default CardComponent;
