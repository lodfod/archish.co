import { Link } from "react-router-dom";
import flamingoImage from "../assets/archish_flamingo.png";
import headShot from "../assets/headshot.png";
import { MapPinIcon, AcademicCapIcon } from "@heroicons/react/24/outline";
import { Tooltip } from "@material-tailwind/react";

function GeneralView() {
  return (
    <div>
      <div className="py-20 px-20 font-rasa text-2xl">
        <Link to="/" aria-label="Home" className="home arrive inline-flex items-center">
          <span className="home-square" />
          <img
            src={flamingoImage}
            alt=""
            className="flamingo h-12 w-12 object-cover grayscale transition duration-300 hover:grayscale-0"
          />
        </Link>
        <div className=" sm:px-12">
          <div className="pt-10">
            <div>
              <div className="flex items-center">
                <div>
                  <img src={headShot} className="headshot w-24 rounded-full" alt="" />
                </div>
                <div className="flex-0 ml-5">
                  <div className="hidden sm:block">
                    <div className="bio-name arrive w-max font-rasa text-4xl">archish arun</div>

                    <div className="rise flex font-extralight font-dm text-gray-400">
                      <div className="flex text-sm">
                        <MapPinIcon className="w-4 mr-0.5 font-bold stroke-current stroke-2  text-gray-400" />
                        los altos, ca &nbsp;|| &nbsp;
                      </div>
                      <div className="flex text-sm">
                        <AcademicCapIcon className="font-bold w-4 mr-0.5 stroke-2  text-gray-400" />
                        stanford university
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-10 lg:w-4/5 space-y-2">
            <div className="rise text-2xl" style={{ "--n": 1 } as React.CSSProperties}>bio</div>
            <div className="rise text-sm font-dm" style={{ "--n": 2 } as React.CSSProperties}>
              hey! my name is{" "}
              <Tooltip
                className="rounded-md bg-black text-white px-2 py-1"
                content={<div className=""> [ˈɑːʧɪʃ, "ar-cheesh"]</div>}
              >
                <span className="hover:cursor-pointer glow underline">
                  archish
                </span>
              </Tooltip>
              , and i'm a college student studying computer science. after 2
              years of undergrad at nyu, i transferred to stanford and
              discovered a newfound interest in human-centric artificial
              intelligence and linguistics. i interned at paypal in the summers
              of 2022 and 2023, where i worked on cross-channel payments tools
              for large merchants and robotic testing automations. most recently, i
              worked at{" "}
              <Tooltip
                className="rounded-md bg-black text-white px-2 py-1"
                content={<div className="">https://holisticai.com</div>}
              >
                <a
                  href="https://holisticai.com"
                  target="_blank"
                  className="hover:cursor-pointer glow underline"
                >
                  holistic ai
                </a>
              </Tooltip>
              , conducting research across a broad variety of AI applications.
              check out our paper on LLM hallucination mitigation{" "}
              <Tooltip
                className="rounded-md bg-black text-white px-2 py-1"
                content={
                  <div className="">
                    THaMES: An End-to-End Tool for Hallucination Mitigation and
                    Evaluation in LLMs
                  </div>
                }
              >
                <a
                  href="https://arxiv.org/abs/2409.11353"
                  target="_blank"
                  className="hover:cursor-pointer glow underline"
                >
                  here
                </a>
              </Tooltip>
              ! today, i'm working on  <Tooltip
                className="rounded-md bg-black text-white px-2 py-1"
                content={
                  <div className="">
                   https://cocreate.so
                  </div>
                }
              >
                <a
                  href="https://cocreate.so"
                  target="_blank"
                  className="hover:cursor-pointer glow underline"
                >
                  cocreate
                </a>
              </Tooltip>, a set of tools empowering professional video producers and agencies to keep up with the ever-increasing amount of content being created in today's world.
            </div>
            <div className="rise text-sm font-dm pt-1" style={{ "--n": 3 } as React.CSSProperties}>
              <span>
                i also make music! i've composed, produced, and released 13
                singles and 2 albums as part of pop/funk production team{" "}
                <Tooltip
                  className="rounded-md bg-black text-white px-2 py-1"
                  content={<div className="">https://52prime.com</div>}
                >
                  <a
                    href="https://52prime.com"
                    className=" hover:cursor-pointer glow underline"
                  >
                    52prime
                  </a>
                </Tooltip>
                , as well as several compositions as a solo artist, available on{" "}
                <Tooltip
                  className="rounded-md bg-black text-white px-2 py-1"
                  content={
                    <div className="">
                      <span className="font-bold">archish arun </span>on spotify
                    </div>
                  }
                >
                  <a
                    href="https://open.spotify.com/artist/4f5hsDIno1YcAWvudVPyeu?si=NOZUlFIgTNOfe2Iz3Pe9Og"
                    target="_blank"
                    className=" hover:cursor-pointer glow underline"
                  >
                    spotify
                  </a>
                </Tooltip>{" "}
                +{" "}
                <Tooltip
                  className="rounded-md bg-black text-white px-2 py-1"
                  content={
                    <div className="">
                      <div className="">
                        <span className="font-bold">archish arun </span>on apple
                        music
                      </div>
                    </div>
                  }
                >
                  <a
                    href="https://music.apple.com/us/artist/archish-arun/1631020076"
                    target="_blank"
                    className=" hover:cursor-pointer glow underline"
                  >
                    apple music
                  </a>
                </Tooltip>
                , and wherever else people listen.
              </span>
            </div>
            <div className="pt-2">
              <div className="rise text-2xl" style={{ "--n": 4 } as React.CSSProperties}>cool stuff:</div>
              <ul className="list-disc list-outside space-y-0 text-sm font-dm pt-1">
                <div className="px-5">
                  <li className="rise list-item text-gray-400" style={{ "--n": 5 } as React.CSSProperties}>
                    <span>
                      {" "}
                      i co-founded{" "}
                      <Tooltip
                        className="rounded-md bg-black text-white px-2 py-1"
                        content={
                          <div className="">
                            <div className="">https://upsideapp.io</div>
                          </div>
                        }
                      >
                        <a
                          href="https://upside-landing-next-r34f.vercel.app/"
                          target="_blank"
                          className=" hover:cursor-pointer glow underline"
                        >
                          upside,
                        </a>
                      </Tooltip>
                    </span>{" "}
                    an llm-powered second brain. backed by general catalyst
                    through rough draft ventures at a multi-million dollar
                    valuation.
                  </li>
                  <li className="rise pt-1 list-item text-gray-400" style={{ "--n": 6 } as React.CSSProperties}>
                    here is a{" "}
                    <Tooltip
                      className="rounded-md bg-black text-white px-2 py-1"
                      content={
                        <div className="">
                          <div className="">
                            <span className="font-bold">performances</span>{" "}
                            (youtube playlist)
                          </div>
                        </div>
                      }
                    >
                      <a
                        href="https://www.youtube.com/watch?v=acpQSe8OUiA&list=PLMNm6DWa-B4rIOTQiMunqoU49_Gxw4Fyb&index=1"
                        target="_blank"
                        className=" hover:cursor-pointer glow underline"
                      >
                        youtube playlist
                      </a>
                    </Tooltip>{" "}
                    of recent jazz/funk/pop/other performances. i'm mainly a
                    piano player, but working on my bass chops & expanding my
                    instrument arsenal!
                  </li>
                  <li className="rise pt-1 list-item text-gray-400" style={{ "--n": 7 } as React.CSSProperties}>
                    in high school, a friend and i wrote a spoken word poem
                    about music's relevance. we{" "}
                    <Tooltip
                      className="rounded-md bg-black text-white px-2 py-1"
                      content={
                        <div className="">
                          <span>
                            <div className="font-bold">
                              purpose of music in changing times
                            </div>
                            (youtube)
                          </span>
                        </div>
                      }
                    >
                      <a
                        href="https://www.youtube.com/watch?v=ejxvZd45hVw"
                        target="_blank"
                        className=" hover:cursor-pointer glow underline"
                      >
                        performed it
                      </a>
                    </Tooltip>{" "}
                    at a tedx event.
                  </li>
                  <li className="rise text-gray-400 pt-1" style={{ "--n": 8 } as React.CSSProperties}>
                    i started a new funk/rnb/pop band at stanford. we're not
                    famous yet, but if you're reading this in the future, maybe
                    we are! follow us on instagram{" "}
                    <Tooltip
                      className="rounded-md bg-black text-white px-2 py-1"
                      content={
                        <div className="">
                          <span>
                            <div className="font-bold">@whatsthemoveband</div>
                            (instagram)
                          </span>
                        </div>
                      }
                    >
                      <a
                        href="https://instagram.com/whatsthemoveband"
                        target="_blank"
                        className=" hover:cursor-pointer glow underline"
                      >
                        @whatsthemoveband
                      </a>
                    </Tooltip>{" "}
                    :)
                  </li>
                </div>
              </ul>
              <div className="rise pt-3" style={{ "--n": 9 } as React.CSSProperties}>
                <div className="hidden absolute">
                  hi ian if you're seeing this the answer is 8292
                </div>
                <div className="text-2xl">contact</div>
                <div className="text-sm font-dm pt-1">
                  i love meeting new people! feel free to reach out to me at{" "}
                  <Tooltip
                    className="rounded-md bg-black text-white px-2 py-1"
                    content={
                      <div className="">
                        <span>
                          send an email to{" "}
                          <div className="font-bold"> me@archisharun.com</div>
                        </span>
                      </div>
                    }
                  >
                    <a
                      href="mailto:me@archisharun.com"
                      className="hover:cursor-pointer glow underline"
                    >
                      me@archisharun.com
                    </a>
                  </Tooltip>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GeneralView;
