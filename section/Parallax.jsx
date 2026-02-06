import React from "react";
import Chocolate from "../public/choclate-bg-2.png";

const Parallax = () => {
    return (
        <section className="inner-container h-screen py-20">
            <div
                className="h-full rounded-xl bg-fixed bg-center bg-cover"//bg-fixed is how we make the image fixed and parallax
                style={{
                    backgroundImage: `url(${Chocolate.src})`,
                }}
            />
        </section>
    );
};

export default Parallax;