"use client";
import React, { ReactNode } from "react";
import "../styles/MainContent.scss";

interface Props {
  children: ReactNode;
}

export const MainContent = ({ children }: Props) => {
  return <div className="main-scroll">{children}</div>;
};
