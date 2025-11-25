import React from "react";
interface Props {
  term: string;
  children: React.ReactNode | React.ReactNode[];
}

function DefinitionItem({ term, children }: Props) {
  return (
    <dl>
      <dt>{term}</dt>
      <dd>{children}</dd>
    </dl>
  );
}

export default DefinitionItem;
