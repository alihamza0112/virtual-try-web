import { useState } from "react";
import { Tab } from "@headlessui/react";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

function TabsComponent({ tabs }) {
  return (
    <div className="w-full p-5 sm:px-0 ml-0 sm:ml-5">
      <Tab.Group>
        <Tab.List className="flex space-x-1 rounded-xl bg-[#F36B22] p-1">
          {tabs.map((item, index) => (
            <Tab
              key={index}
              className={({ selected }) =>
                classNames(
                  "w-full rounded-lg py-2.5 text-sm font-medium leading-5 text-[#032E42]",
                  "ring-white ring-opacity-60 ring-offset-2 ring-offset-[#032E42] focus:outline-none focus:ring-2",
                  selected
                    ? "text-white bg-[#032E42] shadow"
                    : "text-[#032E42] hover:text-white hover:bg-white/[0.12]"
                )
              }
            >
              {item.title}
            </Tab>
          ))}
        </Tab.List>
        <Tab.Panels className="mt-2">
          {tabs.map((item, index) => (
            <Tab.Panel
              key={index}
              className={classNames(
                "rounded-xl bg-[#F36B22] p-3",
                "ring-white ring-opacity-60 ring-offset-2 ring-offset-[#032E42] focus:outline-none focus:ring-2"
              )}
            >
              <p className="text-base text-white text-justify">
                {item.description}
              </p>
            </Tab.Panel>
          ))}
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
}
export default TabsComponent;
