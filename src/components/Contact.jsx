import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="
py-24
bg-slate-50
"
    >
      <div
        className="
max-w-7xl
mx-auto
px-6
"
      >
        {/* Heading */}

        <div
          className="
text-center
mb-16
"
        >
          <p
            className="
text-blue-600
font-medium
mb-3
"
          >
            Contact
          </p>

          <h2
            className="
text-3xl
md:text-4xl
font-bold
text-slate-900
mb-4
"
          >
            Let's Work Together
          </h2>

          <p
            className="
text-slate-500
max-w-2xl
mx-auto
leading-8
"
          >
            Feel free to reach out for collaboration, projects, opportunities,
            or just to connect.
          </p>
        </div>

        <div
          className="
grid
lg:grid-cols-2
gap-10
"
        >
          {/* Left side */}

          <div
            className="
space-y-6
"
          >
            <div
              className="
bg-white
p-6
rounded-2xl
shadow-sm
flex
items-center
gap-4
"
            >
              <div
                className="
text-blue-600
text-2xl
"
              >
                <FaEnvelope />
              </div>

              <div>
                <h3 className="font-semibold">Email</h3>

                <p className="text-slate-500">yourmail@example.com</p>
              </div>
            </div>

            <div
              className="
bg-white
p-6
rounded-2xl
shadow-sm
flex
items-center
gap-4
"
            >
              <div
                className="
text-blue-600
text-2xl
"
              >
                <FaPhone />
              </div>

              <div>
                <h3 className="font-semibold">Phone</h3>

                <p className="text-slate-500">+234 xxx xxx xxxx</p>
              </div>
            </div>

            <div
              className="
bg-white
p-6
rounded-2xl
shadow-sm
flex
items-center
gap-4
"
            >
              <div
                className="
text-blue-600
text-2xl
"
              >
                <FaMapMarkerAlt />
              </div>

              <div>
                <h3 className="font-semibold">Location</h3>

                <p className="text-slate-500">Abuja, Nigeria</p>
              </div>
            </div>

            {/* Social links */}

            <div
              className="
flex
gap-5
pt-4
"
            >
              <a
                href="#"
                className="
w-12
h-12
rounded-full
bg-white
shadow-sm
flex
items-center
justify-center
hover:scale-110
transition
"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="
w-12
h-12
rounded-full
bg-white
shadow-sm
flex
items-center
justify-center
hover:scale-110
transition
"
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="
w-12
h-12
rounded-full
bg-white
shadow-sm
flex
items-center
justify-center
hover:scale-110
transition
"
              >
                <FaTwitter />
              </a>
            </div>
          </div>

          {/* Right side form */}

          <div
            className="
bg-white
rounded-2xl
shadow-sm
p-8
"
          >
            <form
              className="
space-y-6
"
            >
              <input
                type="text"
                placeholder="Your Name"
                className="
w-full
border
border-slate-300
rounded-xl
p-4
outline-none
focus:border-blue-500
"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="
w-full
border
border-slate-300
rounded-xl
p-4
outline-none
focus:border-blue-500
"
              />

              <input
                type="text"
                placeholder="Subject"
                className="
w-full
border
border-slate-300
rounded-xl
p-4
outline-none
focus:border-blue-500
"
              />

              <textarea
                rows="5"
                placeholder="Message"
                className="
w-full
border
border-slate-300
rounded-xl
p-4
outline-none
focus:border-blue-500
"
              />

              <button
                className="
w-full
bg-blue-600
text-white
py-4
rounded-xl
hover:bg-blue-700
transition
"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
