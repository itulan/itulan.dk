import React from "react";

export type InformationSubject = {
  topic: string;
  id: string;
  paragraphs: React.ReactElement[];
};

export type Sponsor = {
  id: string;
  primary: boolean;
  name: string;
  link: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  text: string;
};

export type Tournament = {
  title: string;
  url: string;
  day: string;
  startTime: string;
  duration: string;
  location: string;
  platform: string;
  description: React.ReactElement;
  logoPath: string;
};

export type LocaleLeaf =
  | string
  | boolean
  | React.ReactElement
  | InformationSubject
  | Sponsor
  | Tournament
  | ((props: unknown) => React.ReactElement);

function isInformationSubject(value: unknown): value is InformationSubject {
  return (
    typeof value === "object" &&
    value !== null &&
    "topic" in value &&
    typeof value.topic === "string" &&
    "id" in value &&
    typeof value.id === "string" &&
    "paragraphs" in value &&
    Array.isArray(value.paragraphs) &&
    value.paragraphs.every(React.isValidElement)
  );
}
function isSponsor(value: unknown): value is Sponsor {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "primary" in value &&
    typeof value.primary === "boolean" &&
    "name" in value &&
    typeof value.name === "string" &&
    "link" in value &&
    typeof value.link === "string" &&
    "srcSet" in value &&
    typeof value.srcSet === "string" &&
    "width" in value &&
    typeof value.width === "number" &&
    value.width > 0 &&
    "height" in value &&
    typeof value.height === "number" &&
    value.height > 0 &&
    "alt" in value &&
    typeof value.alt === "string" &&
    "text" in value &&
    typeof value.text === "string"
  );
}
function isTournament(value: unknown): value is Tournament {
  return (
    typeof value === "object" &&
    value !== null &&
    "title" in value &&
    typeof value.title === "string" &&
    "url" in value &&
    typeof value.url === "string" &&
    "day" in value &&
    typeof value.day === "string" &&
    "startTime" in value &&
    typeof value.startTime === "string" &&
    "duration" in value &&
    typeof value.duration === "string" &&
    "location" in value &&
    typeof value.location === "string" &&
    "platform" in value &&
    typeof value.platform === "string" &&
    "description" in value &&
    React.isValidElement(value.description) &&
    "logoPath" in value &&
    typeof value.logoPath === "string"
  );
}

export function isLocaleLeaf(value: unknown): value is LocaleLeaf {
  return (
    typeof value === "string" ||
    typeof value === "boolean" ||
    typeof value === "function" ||
    isInformationSubject(value) ||
    isSponsor(value) ||
    isTournament(value) ||
    React.isValidElement(value)
  );
}
