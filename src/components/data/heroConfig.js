 import { Github, Linkedin, Mail, Phone, CodeSquare, FileDown } from 'lucide-react';

export const heroData = {
  name: "Lukesh Pawar",
  title: "Mathematics & Computing + MBA | Full Stack & AI Developer",
  description:
    "B.Tech in Mathematics and Computing with an MBA minor at RGIPT. Passionate about building intelligent systems, efficient web apps, and applying tech for social change.",
  contact: {
    email: "22mc3021@rgipt.ac.in",
    phone: "+918817729799",
    cv: "../public/22MC3021-RESUME.pdf" // Update this path if your resume file name/location is different
  },
  socials: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/lukesh-pawar-4b7853363/",
      icon: Linkedin,
      color: "hover:text-blue-400"
    },
    {
      name: "GitHub",
      url: "https://github.com/LukeshPawar",
      icon: Github,
      color: "hover:text-gray-300"
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/LUKESH_1110/", // Add your LeetCode URL here if you have one
      icon: CodeSquare,
      color: "hover:text-yellow-400"
    },
    {
      name: "Email",
      url: "mailto:22mc3021@rgipt.ac.in",
      icon: Mail,
      color: "hover:text-red-400"
    },
    {
      name: "Phone",
      url: "tel:+918817729799",
      icon: Phone,
      color: "hover:text-green-400"
    }
  ]
};
