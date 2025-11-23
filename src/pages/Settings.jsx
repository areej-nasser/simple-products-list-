import { useContext } from "react";
import { LanguageContext } from "../context/Langtheme";

export default function Settings() {
  const { lang, setLang } = useContext(LanguageContext);
  console.log("Context value:", lang);

  return (
    <select
      className="form-select"
      aria-label="Select language"
      value={lang}
      onChange={(e) => setLang(e.target.value)}
    >
      <option value="en">English</option>
      <option value="ar">Arabic</option>
    </select>
  );
}
