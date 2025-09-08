import React from "react";

type HeaderProps = {
  title: string;
};

function Header({ title }: HeaderProps) {
  return <h2 style={{ color: "green" }}>{title}</h2>;
}

export default Header;