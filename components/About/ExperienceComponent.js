import React from "react";
import ExperienceSubComponent from "./ExperienceSubComponent";
import TechComponent from "./TechComponent";

function ExperienceComponent() {
  const expItems = [
    { id: 1, name: "Business Tools" },
    { id: 2, name: "Mobile Apps" },
    { id: 3, name: "Data Driven" },
    { id: 4, name: "Training AI Models" },
  ];
  return (
    <div>
      <div className="flex flex-col xl:flex-row items-center justify-center mb-16 mt:0 lg:-mt-10 mx-0 md:mx-20">
        <div className="flex flex-col">
          <TechComponent
            circleColor="#DE4F4F"
            color="#D83030"
            image="/icon-pay-per-click.png"
            heading="Data Science"
            description="Convert raw data into meaningful, informational building block of your organization."
          />
          <TechComponent
            circleColor="#F5B231"
            color="#F3A712"
            image="/icon-artist2.png"
            heading="Customized Solutions"
            description="We help you build enterprise scale web/desktop/mobile applications with the aid of Artificial Intelligence."
          />
        </div>
        <div className="w-full">
          <ExperienceSubComponent
            color="#202020"
            heading="5+ Years Experience"
            description="50 + organizations served by building"
            expItems={expItems}
            buttonText="Get Free Quote"
            url="/Contact"
          />
        </div>

        <div className="flex flex-col">
          <TechComponent
            circleColor="#F5B231"
            color="#F3A712"
            image="/icon-process2.png"
            heading="Mobile Applications"
            description="We build native and cross platform mobile applications with compliances and global standards."
          />
          <TechComponent
            circleColor="#DE4F4F"
            color="#D83030"
            image="/icon-stats.png"
            heading="Cloud Computing"
            description="We help you build applications with use of latest Cloud computing, DevOPS tools and containerization."
          />
        </div>
      </div>
    </div>
  );
}

export default ExperienceComponent;
