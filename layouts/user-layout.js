import { useState } from "react";
import PropTypes from "prop-types";
import Header from "../components/Header/Header";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

export const UserLayout = (props) => {
  const { children } = props;

  return (
    <div className="bg-white">
      <Header />
      <Navbar />
      {children}
      <Footer />
    </div>
  );
};

UserLayout.propTypes = {
  children: PropTypes.node,
};
