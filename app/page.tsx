import Image from "next/image";
// import ContactPage from "./contact/page";
import { Button } from "@heroui/button";

// export default function Home() {
//   return (
//    <div>
//     <h3 className="text-3xl text-red-500">Welcome to Vawina Coaching</h3>    
//    </div>
//   );
// }


export default function Home() {
  return (
    <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 text-white">
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <div className="grid items-center gap-16 md:grid-cols-2">

          {/* Left Content */}
          <div>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Book Coaching Sessions <br />
              <span className="text-indigo-200">
                That Fit Your Goals
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-indigo-100">
              Choose a coaching package, schedule your sessions, and
              track your progress — all in one simple booking platform.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="/packages"
                className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-50 transition"
              >
                View Packages
              </a>

              <a
                href="/register"
                className="inline-flex items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold hover:bg-white/10 transition"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
