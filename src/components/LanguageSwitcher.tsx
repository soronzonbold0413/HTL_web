import React, { useState } from "react";
import { useLanguage } from "../LanguageContext";

import { Label, Switch, Input } from "../styles/main";

type LanguageSwitcherProps = {
  showBackground?: boolean;
};

// const LanguageSwitcher: React.FC = () => {
const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  showBackground,
}) => {
  const [checked, setChecked] = useState(true);
  const { setLanguage } = useLanguage();
  const { language } = useLanguage();

  const handleChange = () => {
    setChecked((prev) => !prev);
    // Set language based on toggle state
    setLanguage(checked ? "en" : "mn");
  };

  const translations = require(`../../translations/${language}.json`);
  //   const showBackground = this.props.showBackground;

  return (
    <Label showBackground={showBackground}>
      <Input type="checkbox" checked={checked} onChange={handleChange} />
      <Switch checked={checked}>
        <span>{translations.language === "MN" ? "EN" : "MN"}</span>
      </Switch>
    </Label>
  );
};

export default LanguageSwitcher;
