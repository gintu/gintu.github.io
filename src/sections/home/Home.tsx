import { useRef } from "react";
import styles from "./Home.module.css";

import github from "../../assets/github.svg";
import linkedin from "../../assets/linkedin.svg";
import youtube from "../../assets/youtube.svg";
import Divider from "@/components/divider/Divider";
import Lanyard from "@/components/lanyard/Lanyard";
import gintu from "../../images/gintu.jpeg";
import lanyardBack from "../../assets/lanyard-back.svg";
import lanyardStrap from "../../assets/lanyard-strap.svg";

export default function Home() {
  const slotRef = useRef<HTMLDivElement>(null);

  return (
    <section className={"section"}>
      <div className={styles.lanyardOverlay}>
        <Lanyard
          anchorRef={slotRef}
          passThrough={true}
          frontImage={gintu}
          backImage={lanyardBack}
          strapImage={lanyardStrap}
          cardColor="#141414"
          strapColor="#141414"
          orientation="portrait"
          finish="glossy"
          cornerRadius={0.28}
          size={0.62}
          strapLength={0.32}
          strapWidth={0.68}
          metal="silver"
          breeze={0.45}
          interactive={true}
          intro={true}
        />
      </div>
      <div className="grid-container">
        <div className="col-span-4">
          <div ref={slotRef} className={styles.lanyardSlot}>
            <span className={styles.lanyardHint} aria-hidden="true">
              Drag · Throw · Click to flip
            </span>
          </div>
        </div>
        <div className="col-span-8">
          <h1 className="text-black">Hello,</h1>
          <h1>I'm Gintu Tom</h1>
          <h3
            style={{
              marginBottom: "10px",
            }}
          >
            developer , designer
          </h3>
          <h3>
            I'm an engineer who thrives on all things ambiguous and gnarly. With
            a strong focus on craft, storytelling, and high exploration output,
            I enjoy diving into the details, solving problems thoughtfully, and
            bringing order to chaos.
          </h3>
          <div className={styles.col2grid}>
            <div>
              <p className="text-black">Day job</p>
              <p>
                I'm a product designer who thrives on all things ambiguous and
                gnarly. With a strong focus on craft, storytelling, and high
                exploration output, I enjoy diving into the details, solving
                problems thoughtfully, and bringing order to chaos.
              </p>
            </div>
            <div>
              <p className="text-black">Out of office</p>
              <p>
                I'm a product designer who thrives on all things ambiguous and
                gnarly. With a strong focus on craft, storytelling, and high
                exploration output, I enjoy diving into the details, solving
                problems thoughtfully, and bringing order to chaos.
              </p>
            </div>
          </div>
          <div className={styles.iconContainer}>
            <a href="#">
              <img src={github} alt="Github" />
            </a>
            <a href="#">
              <img src={linkedin} alt="Linkedin" />
            </a>
            <a href="#">
              <img src={youtube} alt="Youtube" />
            </a>
          </div>
          <Divider style={{ marginTop: "3rem" }} />
        </div>
      </div>
    </section>
  );
}
