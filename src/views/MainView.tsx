//@ts-nocheck
import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { loadGallery } from "../gallery/types";

import keyboardImage from "../assets/archish_keyboard.png";
import flamingoImage from "../assets/archish_flamingo.png";
import primeImage from "../assets/archish_52prime.png";
import cameraImage from "../assets/archish_camera.png";
import laptopImage from "../assets/archish_laptop.png";
import linkedinIcon from "../assets/linkedin.png";
import instagramIcon from "../assets/instagram.png";

import { DocumentTextIcon, EnvelopeIcon } from "@heroicons/react/24/outline";

const EMAIL = "mailto:me@archisharun.com?subject=Request for Resume";
// Lit in the colours of the name's gradient, left to right.
const LINKS = [
  { label: "Resume", href: EMAIL, Icon: DocumentTextIcon, color: "#f87171" },
  { label: "Email", href: EMAIL, Icon: EnvelopeIcon, color: "#fb923c" },
  { label: "LinkedIn", href: "https://linkedin.com/in/archisharun", icon: linkedinIcon, color: "#fbbf24" },
  { label: "Instagram", href: "https://instagram.com/archisharun", icon: instagramIcon, color: "#fde047" },
];

function MainView() {
  const navigate = useNavigate();

  useEffect(() => {
    loadGallery().catch(() => {}); // /gallery says so if it fails there too
  }, []);

  const cursorVisible = useRef(true);
  const cursorEnlarged = useRef(false);

  const endX = useRef(window.innerWidth / 2);
  const endY = useRef(window.innerHeight / 2);

  const _x = useRef(0);
  const _y = useRef(0);

  const requestRef = useRef(null);

  const blob = useRef(null);
  const isMobile = useRef(
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) ||
      window.innerWidth <= 768 ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      navigator.msMaxTouchPoints > 0
  );

  const interactiveElements = useRef<HTMLElement[]>([]);

  const mouseMoveEvent = (e: any) => {
    if (!blob.current || isMobile.current) return;

    endX.current = e.pageX - Math.abs(0.04 * window.innerWidth);
    endY.current = e.pageY - Math.abs(window.innerHeight * 0.04);

    blob.current.animate(
      {
        top: endY.current + "px",
        left: endX.current + "px",
      },
      { duration: 1000, fill: "forwards" }
    );
  };

  useEffect(() => {
    // More robust mobile detection using multiple checks
    isMobile.current =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      ) ||
      window.innerWidth <= 768 ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      navigator.msMaxTouchPoints > 0;

    // Only add mouse event listener for non-mobile devices
    if (!isMobile.current) {
      document.addEventListener("mousemove", mouseMoveEvent);
      return () => {
        document.removeEventListener("mousemove", mouseMoveEvent);
      };
    }
  }, []);

  // The name and icons are lit for as long as the ball is behind them, whether
  // it is following the mouse or wandering by itself. The name is told where it is.
  useEffect(() => {
    const targets = [...document.querySelectorAll(".name, .icon")];
    const name = document.querySelector<HTMLElement>(".name");
    let frame: number;
    const check = () => {
      frame = requestAnimationFrame(check);
      if (!blob.current) return;
      const ball = blob.current.getBoundingClientRect();
      const x = ball.left + ball.width / 2;
      const y = ball.top + ball.height / 2;
      const radius = blob.current.offsetWidth * 0.4; // its edge is a blur
      const near = targets.map((el) => {
        const r = el.getBoundingClientRect();
        const dx = Math.max(r.left - x, 0, x - r.right);
        const dy = Math.max(r.top - y, 0, y - r.bottom);
        return dx * dx + dy * dy < radius * radius;
      });
      const along = name && x - name.getBoundingClientRect().left;
      targets.forEach((el, i) => el.classList.toggle("lit", near[i]));
      name?.style.setProperty("--ball", `${along.toFixed(1)}px`);
    };
    check();
    return () => cancelAnimationFrame(frame);
  }, []);

  // Optional: Add a resize listener to update mobile status
  useEffect(() => {
    const handleResize = () => {
      isMobile.current =
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        ) ||
        window.innerWidth <= 768 ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        navigator.msMaxTouchPoints > 0;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobile.current && blob.current) {
      let animationFrameId: number;
      let moveTimer: number;

      const checkIntersections = () => {
        if (!blob.current) return;

        const blobRect = blob.current.getBoundingClientRect();
        const adjustedBlobRect = {
          left: blobRect.left + 20,
          right: blobRect.right - 20,
          top: blobRect.top + 20,
          bottom: blobRect.bottom - 20,
        };

        // Check only the main images (excluding social media icons)
        const images = document.querySelectorAll("img.grayscale");
        images.forEach((el) => {
          const elementRect = el.getBoundingClientRect();

          const isIntersecting = !(
            adjustedBlobRect.right < elementRect.left ||
            adjustedBlobRect.left > elementRect.right ||
            adjustedBlobRect.bottom < elementRect.top ||
            adjustedBlobRect.top > elementRect.bottom
          );

          if (isIntersecting) {
            el.style.transform = "scale(1.1)";
            el.classList.add("grayscale-0");

            setTimeout(() => {
              el.style.transform = "scale(1)";
              el.classList.remove("grayscale-0");
            }, 1000);
          }
        });

        animationFrameId = requestAnimationFrame(checkIntersections);
      };

      const moveBlob = () => {
        // Calculate position relative to viewport height
        const randomX =
          Math.random() * (window.innerWidth * 0.8) + window.innerWidth * 0.1;
        const randomY = Math.random() * (window.innerHeight * 0.8); // Remove the offset

        blob.current?.animate(
          {
            left: `${randomX}px`,
            top: `${randomY}px`,
          },
          {
            duration: 8000,
            easing: "ease-in-out",
            fill: "forwards",
          }
        );

        moveTimer = window.setTimeout(moveBlob, 8000);
      };

      // Start both the movement and intersection checking
      moveBlob();
      checkIntersections();

      return () => {
        // Clean up
        cancelAnimationFrame(animationFrameId);
        clearTimeout(moveTimer);
        blob.current
          ?.getAnimations()
          .forEach((animation) => animation.cancel());
        document.querySelectorAll("img").forEach((el) => {
          el.classList.remove("scale-110", "grayscale-0");
        });
      };
    }
  }, []);

  return (
    <>
      {/* Replace the mobile gradient with a mobile-specific blob */}
      {isMobile.current && (
        <div className="ball-room pointer-events-none fixed inset-0 overflow-hidden">
          <div
            ref={blob}
            className="blob"
            style={{
              position: "absolute",
              top: "0",
              left: "0",
              zIndex: -1,
            }}
          />
        </div>
      )}

      {/* Keep the desktop blob */}
      {!isMobile.current && (
        <div className="blur-2xl">
          <div ref={blob} className="blob"></div>
        </div>
      )}

      <div className="flex min-h-screen flex-col items-center justify-center p-10 text-center text-4xl font-medium lg:flex-row lg:justify-between md:p-20 z-10 ">
        <div className="">
          <div
            onClick={(e) => (window.location.href = "/#")}
            className="name arrive cursor-pointer whitespace-nowrap"
          >
            archish arun
           
          </div>
          <div className="icons flex justify-between px-4 pt-1">
            {LINKS.map(({ label, href, icon, Icon, color }, n) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="icon arrive"
                style={{ "--lit": color, "--n": n + 1 }}
                {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
              >
                {Icon ? <Icon /> : <span style={{ "--icon": `url(${icon})` }} />}
              </a>
            ))}
          </div>
        </div>

        <div className="figures pt-2 flex flex-col sm:flex-row justify-center items-center align-middle max-lg:sm:pt-10">
          <button className="arrive" style={{ "--n": 4 }} data-door="bio" onClick={() => navigate("/general")}>
            <div className="w-36 pt-5 flex justify-center">
              <img
                className="transition ease-in-out  hover:scale-110 w-36 hover:cursor-pointer align-middle grayscale hover:grayscale-0 "
                src={flamingoImage}
                alt=""
              />
            </div>
          </button>

          <button className="arrive max-sm:mt-1" style={{ "--n": 5 }} data-door="gallery" onClick={() => navigate("/gallery")}>
            <div className="h-16 flex justify-center items-center">
              <img
                className="transition ease-in-out hover:scale-110 hover:cursor-pointer h-16 grayscale hover:grayscale-0"
                src={cameraImage}
                alt="photographs"
              />
            </div>
          </button>

          <button className="arrive max-sm:mt-8 sm:ml-14" style={{ "--n": 6 }} data-door="build" onClick={() => navigate("/build")}>
            <div className="h-16 flex justify-center items-center">
              <img
                className="transition ease-in-out hover:scale-110 hover:cursor-pointer h-16 grayscale hover:grayscale-0"
                src={laptopImage}
                alt="projects"
              />
            </div>
          </button>

          <button
            className="arrive max-sm:-mt-1"
            style={{ "--n": 7 }}
            onClick={() =>
              window.open(
                "https://open.spotify.com/artist/4f5hsDIno1YcAWvudVPyeu?si=OKrmNktfS9Cp8L6Nb9vbzQ",
                "_blank"
              )
            }
          >
            <div className="h-36 w-36 flex justify-center align-middle">
              <img
                className="transition ease-in-out  hover:scale-110 hover:cursor-pointer h-36 grayscale hover:grayscale-0 "
                src={keyboardImage}
                alt=""
              />
            </div>
          </button>

          {/* <button
            onClick={() => window.open("https://linktr.ee/52prime", "_blank")}
          >
            <div className="w-44 flex justify-center align-middle">
              <img
                className="transition ease-in-out  hover:scale-110 hover:cursor-pointer  w-44 grayscale hover:grayscale-0 pt-6 "
                src={primeImage}
                alt=""
              />
            </div>
          </button> */}
        </div>
      </div>
    </>
  );
}

export default MainView;
