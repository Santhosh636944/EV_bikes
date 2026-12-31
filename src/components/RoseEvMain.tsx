"use client";

import { useState } from "react";
import AmpereShowcase from "@/components/AmpereShowcase";
import EnquirySection from "@/components/EnquirySection";

export default function RoseEvMain() {
  const [selectedEnquiryModel, setSelectedEnquiryModel] = useState<string>("");

  return (
    <>
      <AmpereShowcase onSelectEnquiryModel={setSelectedEnquiryModel} />
      <EnquirySection selectedModelName={selectedEnquiryModel} />
    </>
  );
}
