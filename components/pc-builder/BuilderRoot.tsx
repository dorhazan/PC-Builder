"use client";

import { useState } from "react";
import { CategorySwitcher, type Category } from "./CategorySwitcher";
import { PCBuilderApp } from "./PCBuilderApp";
import { LaptopBuilderApp } from "./LaptopBuilderApp";
import { CameraBuilderApp } from "./CameraBuilderApp";

export function BuilderRoot() {
  const [category, setCategory] = useState<Category>("pc");

  return (
    <div className="space-y-6">
      <div className="flex justify-center">
        <CategorySwitcher value={category} onChange={setCategory} />
      </div>
      {category === "pc" && <PCBuilderApp />}
      {category === "laptop" && <LaptopBuilderApp />}
      {category === "camera" && <CameraBuilderApp />}
    </div>
  );
}
