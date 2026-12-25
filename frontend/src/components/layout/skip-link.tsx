import { TranslatedText } from "@/components/shared/translated-text";

export function SkipLink() {
  return (
    <a href="#main" className="skip-link">
      <TranslatedText k="skip.link" />
    </a>
  );
}
