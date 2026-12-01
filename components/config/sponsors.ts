//import AccenturePrimaryLogo from "@assets/img/common/sponsor_logos/accenture/Acc_Logo_White_Purple_RGB.png?w=256;512;1024;2048;4096&format=webp&as=srcset&imagetools";
//import AccentureLogo from "@assets/img/common/sponsor_logos/accenture/AccentureLogo.png?w=128;256;384;512;768&format=webp&as=srcset&imagetools";
import IDALogo from "@assets/img/common/sponsor_logos/ida/IDA_Logo_2.png?w=256;512;768;1024&format=webp&as=srcset&imagetools";
import IOILogo from "@assets/img/common/sponsor_logos/ioi/IOI_white_large.png?w=256;512;1024;2048&format=webp&as=srcset&imagetools";
//import KMDLogo from "@assets/img/common/sponsor_logos/kmd/KMD_WHITE.svg?w=256;512;1024;2048;4096&format=webp&as=srcset&imagetools";

export type Sponsor = {
  id: string;
  primary: boolean;
  name: string;
  link: string;
  srcSet: string;
  alt: string;
  text: string;
};

export default [
  /* {
    id: "accenture",
    primary: true,
    name: "Accenture",
    link: "https://www.accenture.com/",
    srcSet: AccenturePrimaryLogo,
    alt: "Accenture Logo",
    text: "",
  }, */
  {
    id: "ida",
    primary: false,
    name: "IDA",
    link: "https://ida.dk/",
    srcSet: IDALogo,
    alt: "IDA Logo",
    text: "Med over 40.000 studiemedlemmer er IDA Danmarks største fællesskab af studerende inden for it, naturvidenskab og ingeniørfag. Vi arbejder på at give dig og dine medstuderende den bedst mulige studietid og de bedste forudsætninger for at få en god start på karrieren. I løbet af studietiden og over i første job står vi klar med faglig rådgivning og sparring, der kan være med til at sikre at du står stærkest på arbejdsmarkedet.",
  },
  {
    id: "ioi",
    primary: false,
    name: "IO Interactive",
    link: "https://ioi.dk/",
    srcSet: IOILogo,
    alt: "IOI Logo",
    text: "IO Interactive is an independent game development studio best known for the HITMAN franchise and the recently released 007 First Light, which launched to critical acclaim and became the highest-rated game in the studio's history. From our studios across Europe, including Copenhagen, we create immersive experiences for millions of players worldwide. We are proud to support ITU's LAN party and the next generation of gaming enthusiasts, developers, and creators.",
  },
  /* {
    id: "kmd",
    primary: false,
    name: "KMD",
    link: "https://www.kmd.dk/",
    srcSet: KMDLogo,
    alt: "KMD logo",
    text: "",
  },
  {
    id: "accenture",
    primary: false,
    name: "Accenture",
    link: "https://www.accenture.com/",
    srcSet: AccentureLogo,
    alt: "Accenture logo",
    text: "",
  }, */
] satisfies Sponsor[];
