"use client";
import { ReactNode } from "react";
import { Header } from "./Header";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="layout">
      <div className="layout-inner">
        <Header />
        <main className="main-content">{children}</main>
      </div>
    </div>
  );
};
