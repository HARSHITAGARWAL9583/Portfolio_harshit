import { useForm, ValidationError } from "@formspree/react";

function Contact() {
  const [state, handleSubmit] = useForm("xblzqglj");

  if (state.succeeded) {
    return (
      <div className="min-h-screen bg-[#e6dace] flex items-center justify-center">
        <p className="text-2xl font-semibold text-green-600 text-center">
          Thank you! Your message has been sent ✅
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#e6dace]">
      <div className="max-w-3xl mx-auto pt-20 mt-20 pb-20">
        <div className="flex items-center justify-center gap-2 py-12">
          <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
          <h1 className="text-3xl font-bold text-center">Let's Talk</h1>
        </div>

        {/* Formspree connected form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col bg-white px-8 py-12 shadow-md rounded-lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6 mb-6">

            <div className="w-full mb-4">
              <label className="block mb-2">First Name</label>
              <input
                name="firstName"
                type="text"
                required
                className="px-2 py-2 border border-gray-400 outline-none w-full placeholder:text-xs"
                placeholder="Enter First Name"
              />
            </div>

            <div className="w-full mb-4">
              <label className="block mb-2">Last Name</label>
              <input
                name="lastName"
                type="text"
                required
                className="px-2 py-2 border border-gray-400 outline-none w-full placeholder:text-xs"
                placeholder="Enter Last Name"
              />
            </div>

            <div className="w-full mb-4">
              <label className="block mb-2">Email</label>
              <input
                name="email"
                type="email"
                required
                className="px-2 py-2 border border-gray-400 outline-none w-full placeholder:text-xs"
                placeholder="Enter Email address"
              />
              <ValidationError prefix="Email" field="email" errors={state.errors} />
            </div>

            <div className="w-full mb-4">
              <label className="block mb-2">Subject</label>
              <input
                name="subject"
                type="text"
                className="px-2 py-2 border border-gray-400 outline-none w-full placeholder:text-xs"
                placeholder="Enter Subject"
              />
            </div>

            <div className="w-full mb-4">
              <label className="block mb-2">Message</label>
              <textarea
                name="message"
                required
                className="px-2 py-2 border border-gray-400 outline-none w-full h-40 placeholder:text-xs resize-none"
                placeholder="Enter Message"
              ></textarea>
              <ValidationError prefix="Message" field="message" errors={state.errors} />
            </div>
          </div>

          <button
            className={`px-6 py-2 rounded-full w-40 text-white transition-all ${state.submitting
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600"
              }`}
            type="submit"
            disabled={state.submitting}
          >
            {state.submitting ? "Sending..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
