import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content grid-rows-2 p-10">
        <nav>
          <h6 className="footer-title">Furnitura</h6>
          <a className="link link-hover">No: 58 A, East Madison</a>
          <a className="link link-hover">Street, Baltimore, MD, USA 4508</a>
          <a className="link link-hover">0000 - 123 - 456789</a>
          <a className="link link-hover">Advertisement</a>
        </nav>
        <nav>
          <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Visit our Store</a>
          <a className="link link-hover">Gallery</a>
          <a className="link link-hover">Portfolio</a>
          <a className="link link-hover">Support</a>
          <a className="link link-hover">Settings</a>
        </nav>
        <nav>
          <h6 className="footer-title">We're Here To Help</h6>
          <a className="link link-hover">Online Payments</a>
          <a className="link link-hover">Gift Cards</a>
          <a className="link link-hover">Return Policy</a>
          <a className="link link-hover">Orders</a>
          <a className="link link-hover">Shipping Methods</a>
        </nav>
        <nav>
          <h6 className="footer-title">Payment Details</h6>
          <a className="link link-hover">
            Quisque id diam vel quam <br /> elementum pulvinar etiam non <br />{" "}
            quam gese
          </a>
          {/* add icons here */}
        </nav>
        <nav>
          <h6 className="footer-title">Explore</h6>
          <a className="link link-hover">Features</a>
          <a className="link link-hover">Enterprise</a>
          <a className="link link-hover">Security</a>
          <a className="link link-hover">Pricing</a>
        </nav>
        <nav>
          <h6 className="footer-title">Apps</h6>
          <a className="link link-hover">Mac</a>
          <a className="link link-hover">Windows</a>
          <a className="link link-hover">iPhone</a>
          <a className="link link-hover">Android</a>
        </nav>
      </footer>
    </div>
  );
};

export default Footer;
