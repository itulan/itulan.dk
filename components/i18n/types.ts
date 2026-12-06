import React from "react";

export type InformationSubject = {
  topic: string;
  id: string;
  paragraphs: React.ReactElement[];
};

export function isInformationSubject(
  value: unknown,
): value is InformationSubject {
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

export type Sponsor = {
  id: string;
  primary: boolean;
  name: string;
  link: string;
  srcSet: string;
  alt: string;
  text: string;
};

export function isSponsor(value: unknown): value is Sponsor {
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
    "alt" in value &&
    typeof value.alt === "string" &&
    "text" in value &&
    typeof value.text === "string"
  );
}
