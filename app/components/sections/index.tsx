import type { Section } from "../../../config/product";
import SplitSection from "./SplitSection";
import FullSection from "./FullSection";
import StatementSection from "./StatementSection";

export default function DynamicSection({
  section,
  priority = false,
}: {
  section: Section;
  priority?: boolean;
}) {
  switch (section.variant) {
    case "full":
      return <FullSection section={section} priority={priority} />;
    case "statement":
      return <StatementSection section={section} />;
    case "split":
    default:
      return <SplitSection section={section} priority={priority} />;
  }
}