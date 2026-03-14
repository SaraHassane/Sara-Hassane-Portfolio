import { 
    FaCss3Alt, FaFigma, FaHtml5, 
    FaJs

} from "react-icons/fa";

import { 
    FiFramer 
} from "react-icons/fi";

import { 
    RiTailwindCssFill 
} from "react-icons/ri";
import { 
    VscGithubInverted 
} from "react-icons/vsc";

import { SiNextdotjs} from "react-icons/si";
import { JSX } from "react/jsx-runtime";

export interface Skill {
    name: string;
    icon: JSX.Element;
}

export const skills: Skill[] = [
    { name: 'Figma', icon: <FaFigma />},
    { name: 'Framer', icon: <FiFramer />},
    { name: 'HTML5', icon: <FaHtml5 /> },
    { name: 'CSS3', icon: <FaCss3Alt />},
    { name: 'JavaScript', icon: <FaJs />},
    { name: 'Next.js', icon: <SiNextdotjs />},
    { name: 'Tailwind', icon: <RiTailwindCssFill />},
    { name: 'Git', icon: <VscGithubInverted />},   
];
