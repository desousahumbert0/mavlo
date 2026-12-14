"use client";

import { useTr } from "@/i18n/tr";
import { useMemo, useState } from "react";
import { clothingTable, convertClothing, convertShoe, shoeSizes, type ClothingSystem, type Gender, type ShoeSystem } from "@/lib/sizes";

const fmtNum = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

export default function SizeConverter() {
  const tr = useTr();
  const [kind, setKind] = useState<"shoes" | "clothing">("shoes");
  const [gender, setGender] = useState<Gender>("women");
  const [shoeSys, setShoeSys] = useState<ShoeSystem>("eu");
  const [shoeVal, setShoeVal] = useState("39");
  const [clothSys, setClothSys] = useState<ClothingSystem>("letter");
  const [clothVal, setClothVal] = useState("M");

  const shoeOptions = useMemo(() => [...new Set(shoeSizes(gender).map((s) => s[shoeSys]))], [gender, shoeSys]);
  const clothOptions = useMemo(() => clothingTable(gender).map((r) => String(r[clothSys])), [gender, clothSys]);

  const shoe = kind === "shoes" ? convertShoe(gender, shoeSys, Number(shoeVal)) : null;
  const cloth = kind === "clothing" ? convertClothing(gender, clothSys, clothVal) : null;

  function changeGender(g: Gender) {
    setGender(g);
    // Keep the same size where possible; otherwise pick the closest one.
    if (kind === "shoes") {
      const eq = convertShoe(gender, shoeSys, Number(shoeVal));
      const next = eq ? convertShoe(g, "eu", eq.eu) : null;
      if (next) setShoeVal(String(next[shoeSys]));
    } else {
      const opts = clothingTable(g).map((r) => String(r[clothSys]));
      if (!opts.includes(clothVal)) setClothVal(opts[Math.floor(opts.length / 2)]);
    }
  }
  function changeShoeSys(s: ShoeSystem) {
    const eq = convertShoe(gender, shoeSys, Number(shoeVal));
    setShoeSys(s);
    if (eq) setShoeVal(String(eq[s]));
  }
  function changeClothSys(s: ClothingSystem) {
    const row = convertClothing(gender, clothSys, clothVal);
    setClothSys(s);
    if (row) setClothVal(String(row[s]));
  }

  const SYS_LABEL: Record<ShoeSystem, string> = { eu: "EU", us: "US", uk: "UK", cm: "Foot length (cm)" };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <div className="seg" role="group" aria-label={tr("Type of size")}>
          <button type="button" aria-pressed={kind === "shoes"} onClick={() => setKind("shoes")}>
            {tr("Shoes")}
          </button>
          <button type="button" aria-pressed={kind === "clothing"} onClick={() => setKind("clothing")}>
            {tr("Clothing")}
          </button>
        </div>
        <div className="seg" role="group" aria-label={tr("Sizing for")}>
          <button type="button" aria-pressed={gender === "women"} onClick={() => changeGender("women")}>
            {tr("Women")}
          </button>
          <button type="button" aria-pressed={gender === "men"} onClick={() => changeGender("men")}>
            {tr("Men")}
          </button>
        </div>
      </div>

      {kind === "shoes" ? (
        <div className="space-y-4">
          <div className="grid max-w-md grid-cols-2 gap-3">
            <div>
              <label className="label" htmlFor="sz-sys">
                {tr("Convert from")}
              </label>
              <select id="sz-sys" className="input" value={shoeSys} onChange={(e) => changeShoeSys(e.target.value as ShoeSystem)}>
                {(Object.keys(SYS_LABEL) as ShoeSystem[]).map((s) => (
                  <option key={s} value={s}>
                    {tr(SYS_LABEL[s])}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="sz-val">
                {tr("Size")}
              </label>
              <select id="sz-val" className="input" value={shoeVal} onChange={(e) => setShoeVal(e.target.value)}>
                {shoeOptions.map((v) => (
                  <option key={v} value={String(v)}>
                    {fmtNum(v)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {shoe ? (
            <dl className="grid gap-3 sm:grid-cols-4" aria-live="polite">
              {(["eu", "us", "uk", "cm"] as ShoeSystem[]).map((s) => (
                <div key={s} className={`rounded-xl border p-3 ${s === shoeSys ? "border-brand bg-brand-soft" : "border-line bg-surface-2"}`}>
                  <dt className="text-xs font-medium text-muted">{tr(SYS_LABEL[s])}</dt>
                  <dd className="mt-0.5 text-2xl font-bold tabular-nums">{fmtNum(shoe[s])}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="alert-error" role="alert">
              {tr("That size is outside the table.")}
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid max-w-md grid-cols-2 gap-3">
            <div>
              <label className="label" htmlFor="cl-sys">
                {tr("Convert from")}
              </label>
              <select id="cl-sys" className="input" value={clothSys} onChange={(e) => changeClothSys(e.target.value as ClothingSystem)}>
                <option value="letter">{tr("Letter (S, M, L)")}</option>
                <option value="eu">EU</option>
                <option value="uk">UK</option>
                <option value="us">US</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="cl-val">
                {tr("Size")}
              </label>
              <select id="cl-val" className="input" value={clothVal} onChange={(e) => setClothVal(e.target.value)}>
                {clothOptions.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {cloth && (
            <dl className="grid gap-3 sm:grid-cols-5" aria-live="polite">
              {[
                ["letter", tr("Letter"), cloth.letter],
                ["eu", "EU", String(cloth.eu)],
                ["uk", "UK", String(cloth.uk)],
                ["us", "US", String(cloth.us)],
                ["cm", gender === "women" ? tr("Bust (cm)") : tr("Chest (cm)"), `≈ ${cloth.cm}`],
              ].map(([key, label, value]) => (
                <div key={key} className={`rounded-xl border p-3 ${key === clothSys ? "border-brand bg-brand-soft" : "border-line bg-surface-2"}`}>
                  <dt className="text-xs font-medium text-muted">{label}</dt>
                  <dd className="mt-0.5 text-2xl font-bold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {gender === "men" && <p className="text-sm text-muted">{tr("For men's tops, UK and US sizes are the chest measurement in inches.")}</p>}
        </div>
      )}
      <p className="text-sm text-muted">{tr("Sizes are approximate and change between brands. If you can, check the brand's own size chart and measure your foot or body.")}</p>
    </div>
  );
}
