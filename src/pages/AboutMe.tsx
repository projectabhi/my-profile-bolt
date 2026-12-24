import { Award, Calendar, MapPin } from "lucide-react";
import { memo } from "react";
import CountUp from "../components/CountUp";
import Reveal from "../components/Reveal";

const AboutMe = memo(() => {
  return (
    <div className="space-y-8">
      <Reveal className="text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">
          Creative Developer & Designer
        </h3>
        <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
          Passionate full-stack developer with 15+ years of experience crafting
          beautiful, functional web application experiences. A dedicated software
          engineer specializing in app development, offering end-to-end solutions
          from concept to deployment. My expertise extends to providing robust
          support services to ensure seamless operation and delivering strategic
          consultancy to optimize your digital presence. I leverage React to
          create dynamic, responsive, and high-performance web applications. My
          passion lies in solving complex technical challenges and translating
          innovative ideas into tangible, user-centric products. I am committed to
          delivering exceptional quality and driving measurable results for my
          clients.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <Reveal delay={0}>
          <div className="group text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-blue-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="font-semibold text-gray-800">Location</h4>
            <p className="text-gray-600">Kolkata, IN</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="group text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-green-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-green-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <h4 className="font-semibold text-gray-800">Experience</h4>
            <p className="text-2xl font-bold text-gradient-accent">
              <CountUp end={15} suffix="+" />
            </p>
            <p className="text-sm text-gray-500">Years</p>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div className="group text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-purple-200 hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-purple-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <h4 className="font-semibold text-gray-800">Projects</h4>
            <p className="text-2xl font-bold text-gradient-accent">
              <CountUp end={10} suffix="+" />
            </p>
            <p className="text-sm text-gray-500">Completed</p>
          </div>
        </Reveal>
      </div>
    </div>
  );
});
export default AboutMe;