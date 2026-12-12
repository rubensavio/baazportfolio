"use client";

import Navbar from "../Navbar/Navbar";
import HeadroomModule from "react-headroom";

const Headroom = HeadroomModule?.default ?? HeadroomModule;

export default function ClientNavbar() {
  return (
    <Headroom>
      <Navbar />
    </Headroom>
  );
}
