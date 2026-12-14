// Node modules
import type { ReactNode } from "react";

// Project files
import Icon from "components/icon/Icon";
import "./info-message.css";

interface Props {
  /** The text to show next to the lightbulb icon. */
  children: ReactNode;
}

export default function InfoMessage({ children }: Props) {
  return (
    <p className="info-message" role="status">
      <Icon name="lightbulb" />
      <span>{children}</span>
    </p>
  );
}
