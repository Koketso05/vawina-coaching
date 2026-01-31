// export default function ContactUsPage() {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//         <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             Contact Us
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             For inquiries, please email us at{" "}
//             <a
//               href="mailto:contact@vawinacoaching.com"
//               className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
//             >
//               contact@vawinacoaching.com
//             </a>
//           </p>
//         </main>
//       </div>
//     );
//   }

export default function ContactUsPage() {
  return (
    <div className="bg-gray-50 py-20 px-6">
      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Contact Us
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Have a question, feedback, or need support?  
            We’d love to hear from you.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          
          {/* Contact Info */}
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              Get in touch
            </h2>
            <p className="mt-3 text-gray-600">
              Fill out the form and our team will get back to you as soon as possible.
            </p>

            <div className="mt-8 space-y-4 text-sm text-gray-600">
              <div>
                <p className="font-medium text-gray-900">Email</p>
                <p>contact@vawinacoaching.com</p>
              </div>
              <div>
                <p className="font-medium text-gray-900">Phone</p>
                <p>+27 00 000 0000</p>
              </div>
              <div>
                <p className="font-medium text-gray-900">Office</p>
                <p>Pretoria, South Africa</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="How can we help?"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Write your message here..."
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};
