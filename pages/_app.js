import "@/styles/globals.css";
import "../styles/transition.css";
import { Chakra_Petch } from "next/font/google";
import Transition from "@/components/Transition";

const font = Chakra_Petch({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
});

export default function App({ Component, pageProps }) {
  return (
    <>
      <style jsx global>{`
        html body,
        html button {
          font-family: ${font.style.fontFamily};
        }
      `}</style>
      <Transition>
        <Component {...pageProps} />
      </Transition>
    </>
  );
}