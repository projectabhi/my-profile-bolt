import { Mail } from "lucide-react";
import GithubIcon from "../components/GithubIcon";
import LinkedinIcon from "../components/LinkedinIcon";
import WhatsappIcon from "../components/WhatsappIcon";
import { memo } from "react";
import ContactForm from "../components/ContactForm";
import Reveal from "../components/Reveal";

const Contact = memo(() => {
  return (
    <div className="space-y-8">
      <Reveal className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Let's Connect</h3>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Always excited to collaborate on interesting projects or discuss new
          opportunities
        </p>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Reveal className="space-y-6">
          <h4 className="text-xl font-semibold text-gray-800 mb-4">
            Contact Information
          </h4>
          {[
            {
              icon: Mail,
              label: "Email",
              value: "projectabhi@gmail.com",
              href: "mailto:projectabhi@gmail.com",
              color: "text-blue-600",
            },
            {
              icon: GithubIcon,
              label: "GitHub",
              value: "@projectabhi",
              href: "https://github.com/projectabhi",
              color: "text-gray-800",
            },
            {
              icon: LinkedinIcon,
              label: "LinkedIn",
              value: "Abhijit Dey",
              href: "https://www.linkedin.com/in/abhijit-dey-64558553",
              color: "text-[#0077b5]",
            },
            {
              icon: WhatsappIcon,
              label: "WhatsApp",
              value: "@abhijit",
              href: "https://wa.me/9851881748",
              color: "text-[#128c7e]",
            },
          ].map((contact) => (
            <a
              target="_blank"
              rel="noopener noreferrer"
              key={contact.label}
              href={contact.href}
              className="flex items-center space-x-4 p-4 bg-white rounded-lg border border-gray-100 hover:border-blue-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center group-hover:bg-blue-100 group-hover:scale-110 transition-all">
                <contact.icon className={`w-6 h-6 ${contact.color}`} />
              </div>
              <div>
                <p className="font-medium text-gray-800">{contact.label}</p>
                <p className="text-gray-600">{contact.value}</p>
              </div>
            </a>
          ))}
        </Reveal>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
});
export default Contact;