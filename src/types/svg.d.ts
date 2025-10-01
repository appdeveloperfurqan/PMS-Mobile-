declare module "*.svg" {
  import React from "react";
  const SvgComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement> & { title?: string }>;
  export default SvgComponent;
}