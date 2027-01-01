import { useEffect, useRef, useState } from "react";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "resume-builder-v1";

interface EntryItem {
  a?: string;
  d?: string;
  s?: string;
  t?: string;
}

interface ResumeData {
  name: string;
  title: string;
  email: string;
  phone: string;
  address: string;
  links: string;
  summary: string;
  skills: string;
  certifications: string;
  band: string;
  compact: "" | "compact";
  fontScale: "standard" | "median" | "larger";
  experience: EntryItem[];
  projects: EntryItem[];
  education: EntryItem[];
}

const blank = (): ResumeData => ({
  name: "",
  title: "",
  email: "",
  phone: "",
  address: "",
  links: "",
  summary: "",
  skills: "",
  certifications: "",
  band: "#d5dde4",
  compact: "",
  fontScale: "standard",
  experience: [{}],
  projects: [{}],
  education: [{}],
});

const sample: ResumeData = {
  ...blank(),
  name: "Your Name",
  title: "Software Developer Intern",
  email: "you@example.com",
  phone: "00000 00000",
  address: "City, State",
  summary:
    "Replace this with two or three lines about your strengths and the role you want.",
  skills:
    "Java\nSpring Boot\nReact.js\nTeamwork\nProblem solving\nTime management",
  certifications:
    "Meta Front-End Developer Certificate\nSmart India Hackathon Finalist (2026)",
  experience: [
    {
      a: "Intern, Company Name",
      d: "Jan 2026 - Mar 2026",
      t: "Describe one task you handled.\nDescribe one result you achieved.",
    },
  ],
  projects: [
    {
      a: "Project Name",
      d: "2026",
      t: "What it does and which tools you used.",
    },
  ],
  education: [
    {
      a: "Course or Degree",
      d: "2024 - 2027",
      s: "University Name",
      t: "Final CGPA: 0.00",
    },
  ],
};

const groups = {
  experience: ["Work experience", "Job title, company"],
  projects: ["Projects", "Project name"],
  education: ["Education", "Degree or course"],
} as const;

type GroupKey = keyof typeof groups;

function splitLines(value?: string): string[] {
  return String(value || "")
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);
}

export function ResumeBuilder() {
  const [data, setData] = useState<ResumeData>(() => {
    if (typeof window === "undefined") return sample;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...blank(), ...JSON.parse(saved) };
    } catch {
      // ignore storage errors
    }
    return sample;
  });

  const [armedClear, setArmedClear] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>("Personal details");
  const [zoom, setZoom] = useState(1);
  const viewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }, [data]);

  useEffect(() => {
    function fit() {
      if (!viewRef.current) return;
      setZoom(Math.min(1, viewRef.current.clientWidth / 794));
    }
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  function updateField<K extends keyof ResumeData>(key: K, value: ResumeData[K]) {
    setArmedClear(false);
    setData((prev) => ({ ...prev, [key]: value }));
  }

  function updateGroupItem(
    group: GroupKey,
    index: number,
    field: keyof EntryItem,
    value: string
  ) {
    setArmedClear(false);
    setData((prev) => ({
      ...prev,
      [group]: prev[group].map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  }

  function addGroupItem(group: GroupKey) {
    setArmedClear(false);
    setData((prev) => ({
      ...prev,
      [group]: [...prev[group], {}],
    }));
  }

  function removeGroupItem(group: GroupKey, index: number) {
    setArmedClear(false);
    setData((prev) => ({
      ...prev,
      [group]: prev[group].filter((_, i) => i !== index),
    }));
  }

  function handleClear() {
    if (!armedClear) {
      setArmedClear(true);
      return;
    }
    setArmedClear(false);
    setData(blank());
  }

  function getFontSizes() {
    const isCompact = Boolean(data.compact);
    if (data.fontScale === "larger") {
      return {
        body: isCompact ? "14.5px" : "15.5px",
        heading: isCompact ? "15px" : "16px",
        role: "16px",
        wordBody: "12pt",
        wordHeading: "12.5pt",
      };
    }
    if (data.fontScale === "median") {
      return {
        body: isCompact ? "13px" : "14px",
        heading: isCompact ? "13.5px" : "14.5px",
        role: "15px",
        wordBody: "11pt",
        wordHeading: "11.5pt",
      };
    }
    return {
      body: isCompact ? "11.5px" : "12.5px",
      heading: "13px",
      role: "14px",
      wordBody: "10.5pt",
      wordHeading: "10.5pt",
    };
  }

  function handlePrintPDF() {
    const pageEl = document.getElementById("resume-a4-page");
    if (!pageEl) return;
    const fs = getFontSizes();

    const printWindow = window.open("", "_blank", "width=900,height=1150");
    if (!printWindow) {
      window.print();
      return;
    }

    printWindow.document.write(`
      <!doctype html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <title>${data.name || "Resume"} - Resume</title>
          <style>
            @page { size: A4; margin: 0; }
            * { box-sizing: border-box; }
            body { margin: 0; background: #fff; color: #111; font: ${fs.body}/1.45 "DM Sans", Arial, sans-serif; }
            #resume-a4-page { width: 100% !important; min-height: 0 !important; height: auto !important; zoom: 1 !important; padding: ${data.compact ? "28px 32px" : "38px 42px"} !important; font-size: ${fs.body} !important; overflow-wrap: anywhere; box-shadow: none !important; }
            h1 { text-align: center; text-transform: uppercase; font-size: 38px; line-height: 1.15; margin: 0; }
            .role { text-align: center; font-weight: 700; font-size: ${fs.role}; }
            .contact { text-align: center; border-top: 1px solid #bbb; margin-top: 12px; padding-top: 12px; }
            h2 { background: ${data.band || "#d5dde4"}; text-transform: uppercase; font-size: ${fs.heading}; margin: ${data.compact ? "10px 0 6px" : "18px 0 10px"}; padding: 6px 20px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            .body { padding: 0 20px; }
            .entry { margin-bottom: ${data.compact ? "7px" : "12px"}; break-inside: avoid; }
            .head { display: flex; justify-content: space-between; gap: 16px; font-weight: 700; }
            .head span:last-child { white-space: nowrap; }
            p { margin: 0; text-align: justify; }
            ul { margin: 4px 0 0; padding-left: 18px; }
            .skills { columns: 3; margin: 0; }
          </style>
        </head>
        <body>
          ${pageEl.outerHTML}
          <script>
            window.onload = function() {
              setTimeout(function() { window.print(); window.close(); }, 250);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  }

  function handleDownloadWord() {
    const pageEl = document.getElementById("resume-a4-page");
    if (!pageEl) return;
    const fs = getFontSizes();

    const fileName = `${(data.name || "resume")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")}-resume.doc`;

    const htmlContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office"
            xmlns:w="urn:schemas-microsoft-com:office:word"
            xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="utf-8" />
          <title>${data.name || "Resume"}</title>
          <style>
            body { font-family: Arial, sans-serif; color: #111; line-height: 1.45; margin: 24px; font-size: ${fs.wordBody}; }
            h1 { text-align: center; text-transform: uppercase; font-size: 28pt; margin: 0 0 2px 0; }
            .role { text-align: center; font-weight: bold; font-size: ${fs.wordHeading}; }
            .contact { text-align: center; border-top: 1px solid #bbb; margin-top: 10px; padding-top: 8px; font-size: 9.5pt; }
            h2 { background: ${data.band || "#d5dde4"}; text-transform: uppercase; font-size: ${fs.wordHeading}; margin: 14px 0 8px 0; padding: 5px 12px; }
            .body { padding: 0 12px; }
            .entry { margin-bottom: 10px; }
            .head { font-weight: bold; }
            p { margin: 0; }
            ul { margin: 4px 0 0 18px; padding: 0; }
          </style>
        </head>
        <body>
          ${pageEl.innerHTML}
        </body>
      </html>
    `;

    const blob = new Blob(["\ufeff", htmlContent], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  const inputClass =
    "mt-1 block w-full rounded border border-border bg-card px-2.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none";
  const labelClass = "mb-2.5 block text-xs font-medium text-muted-foreground";
  const detailsClass =
    "mb-2.5 rounded-md border border-border bg-card px-3 text-sm";
  const summaryClass = "cursor-pointer py-3 font-bold text-foreground";

  const skillLines = splitLines(data.skills);
  const certificationLines = splitLines(data.certifications);
  const contactLine = [data.email, data.phone, data.address, data.links]
    .filter(Boolean)
    .join(" | ");

  function toggleSection(name: string, e: React.MouseEvent) {
    e.preventDefault();
    setOpenSection((prev) => (prev === name ? null : name));
  }

  return (
    <div className="space-y-6">
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,400px)_minmax(0,1fr)]">
        {/* Left: Collapsible Input Cards (Accordion) */}
        <div>
          <details className={detailsClass} open={openSection === "Personal details"}>
            <summary
              className={summaryClass}
              onClick={(e) => toggleSection("Personal details", e)}
            >
              Personal details
            </summary>
            <div className="pb-2">
              {(
                [
                  ["Full name", "name"],
                  ["Job title", "title"],
                  ["Email", "email"],
                  ["Phone", "phone"],
                  ["Address", "address"],
                  ["LinkedIn / GitHub", "links"],
                ] as const
              ).map(([label, key]) => (
                <label key={key} className={labelClass}>
                  {label}
                  <input
                    className={inputClass}
                    value={data[key]}
                    onChange={(e) => updateField(key, e.target.value)}
                  />
                </label>
              ))}
            </div>
          </details>

          <details className={detailsClass} open={openSection === "Summary"}>
            <summary
              className={summaryClass}
              onClick={(e) => toggleSection("Summary", e)}
            >
              Summary
            </summary>
            <div className="pb-2">
              <label className={labelClass}>
                About you
                <textarea
                  rows={3}
                  className={inputClass}
                  value={data.summary}
                  onChange={(e) => updateField("summary", e.target.value)}
                />
              </label>
            </div>
          </details>

          {(Object.entries(groups) as [GroupKey, readonly [string, string]][]).map(
            ([groupKey, [groupTitle, itemLabel]]) => (
              <details
                key={groupKey}
                className={detailsClass}
                open={openSection === groupTitle}
              >
                <summary
                  className={summaryClass}
                  onClick={(e) => toggleSection(groupTitle, e)}
                >
                  {groupTitle}
                </summary>
                <div className="pb-3">
                  {data[groupKey].map((entry, idx) => (
                    <div
                      key={idx}
                      className={
                        idx > 0 ? "mt-2 border-t border-border pt-2.5" : ""
                      }
                    >
                      <label className={labelClass}>
                        {itemLabel}
                        <input
                          className={inputClass}
                          value={entry.a || ""}
                          onChange={(e) =>
                            updateGroupItem(groupKey, idx, "a", e.target.value)
                          }
                        />
                      </label>
                      <label className={labelClass}>
                        Dates
                        <input
                          className={inputClass}
                          value={entry.d || ""}
                          onChange={(e) =>
                            updateGroupItem(groupKey, idx, "d", e.target.value)
                          }
                        />
                      </label>
                      {groupKey === "education" && (
                        <label className={labelClass}>
                          Institute
                          <input
                            className={inputClass}
                            value={entry.s || ""}
                            onChange={(e) =>
                              updateGroupItem(groupKey, idx, "s", e.target.value)
                            }
                          />
                        </label>
                      )}
                      <label className={labelClass}>
                        Points (one per line)
                        <textarea
                          rows={3}
                          className={inputClass}
                          value={entry.t || ""}
                          onChange={(e) =>
                            updateGroupItem(groupKey, idx, "t", e.target.value)
                          }
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => removeGroupItem(groupKey, idx)}
                        className="mb-3 rounded border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
                      >
                        Remove this entry
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addGroupItem(groupKey)}
                    className="rounded bg-[#24425c] px-3 py-1.5 text-xs font-medium text-white hover:opacity-90"
                  >
                    Add entry
                  </button>
                </div>
              </details>
            )
          )}

          <details className={detailsClass} open={openSection === "Key skills"}>
            <summary
              className={summaryClass}
              onClick={(e) => toggleSection("Key skills", e)}
            >
              Key skills
            </summary>
            <div className="pb-2">
              <label className={labelClass}>
                One skill per line
                <textarea
                  rows={4}
                  className={inputClass}
                  value={data.skills}
                  onChange={(e) => updateField("skills", e.target.value)}
                />
              </label>
            </div>
          </details>

          <details className={detailsClass} open={openSection === "Certifications"}>
            <summary
              className={summaryClass}
              onClick={(e) => toggleSection("Certifications", e)}
            >
              Certifications
            </summary>
            <div className="pb-2">
              <label className={labelClass}>
                One certification per line
                <textarea
                  rows={3}
                  className={inputClass}
                  value={data.certifications}
                  onChange={(e) => updateField("certifications", e.target.value)}
                />
              </label>
            </div>
          </details>

          <details className={detailsClass} open={openSection === "Style"}>
            <summary
              className={summaryClass}
              onClick={(e) => toggleSection("Style", e)}
            >
              Style
            </summary>
            <div className="pb-2">
              <label className={labelClass}>
                Band colour
                <input
                  type="color"
                  className="mt-1 block h-9 w-full cursor-pointer rounded border border-border bg-card p-1"
                  value={data.band}
                  onChange={(e) => updateField("band", e.target.value)}
                />
              </label>
              <label className={labelClass}>
                Spacing
                <select
                  className={inputClass}
                  value={data.compact}
                  onChange={(e) =>
                    updateField("compact", e.target.value as "" | "compact")
                  }
                >
                  <option value="">Comfortable</option>
                  <option value="compact">Compact</option>
                </select>
              </label>
              <label className={labelClass}>
                Font size
                <select
                  className={inputClass}
                  value={data.fontScale}
                  onChange={(e) =>
                    updateField(
                      "fontScale",
                      e.target.value as "standard" | "median" | "larger"
                    )
                  }
                >
                  <option value="standard">Standard</option>
                  <option value="median">Median</option>
                  <option value="larger">Larger</option>
                </select>
              </label>
            </div>
          </details>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={handlePrintPDF}
              className="rounded-full px-4 text-xs"
            >
              <Download className="mr-1.5 h-3.5 w-3.5" />
              Download PDF
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDownloadWord}
              className="rounded-full px-4 text-xs"
            >
              <FileText className="mr-1.5 h-3.5 w-3.5" />
              Download Word (.doc)
            </Button>
            <button
              type="button"
              onClick={handleClear}
              className="rounded border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
            >
              {armedClear ? "Tap again to clear everything" : "Clear all fields"}
            </button>
          </div>
        </div>

        {/* Right: A4 Live Preview */}
        <div ref={viewRef} className="min-w-0 overflow-x-auto">
          <div
            id="resume-a4-page"
            style={{
              width: "794px",
              minHeight: "1123px",
              padding: data.compact ? "28px 32px" : "38px 42px",
              fontSize: getFontSizes().body,
              zoom: zoom,
              overflowWrap: "anywhere",
            }}
            className="bg-white text-[#111] shadow-lg"
          >
            <h1
              style={{ fontSize: "34px", lineHeight: 1.15 }}
              className="m-0 text-center font-bold uppercase"
            >
              {data.name}
            </h1>
            {data.title && (
              <div
                style={{ fontSize: getFontSizes().role }}
                className="role text-center font-bold"
              >
                {data.title}
              </div>
            )}
            {contactLine && (
              <div className="contact mt-3 border-t border-[#bbb] pt-3 text-center">
                {contactLine}
              </div>
            )}

            {data.summary && (
              <>
                <h2
                  style={{
                    background: data.band || "#d5dde4",
                    margin: data.compact ? "10px 0 6px" : "18px 0 10px",
                  }}
                  className="px-5 py-1.5 text-[13px] font-bold uppercase"
                >
                  Summary
                </h2>
                <div className="body px-5">
                  <p className="m-0 text-justify">{data.summary}</p>
                </div>
              </>
            )}

            {(Object.entries(groups) as [GroupKey, readonly [string, string]][]).map(
              ([groupKey, [groupTitle]]) => {
                const entries = data[groupKey].filter(
                  (e) => e.a || e.d || e.s || e.t
                );
                if (!entries.length) return null;
                return (
                  <div key={groupKey}>
                    <h2
                      style={{
                        background: data.band || "#d5dde4",
                        margin: data.compact ? "10px 0 6px" : "18px 0 10px",
                      }}
                      className="px-5 py-1.5 text-[13px] font-bold uppercase"
                    >
                      {groupTitle}
                    </h2>
                    <div className="body px-5">
                      {entries.map((entry, idx) => {
                        const points = splitLines(entry.t);
                        return (
                          <div
                            key={idx}
                            style={{
                              marginBottom: data.compact ? "7px" : "12px",
                            }}
                            className="entry break-inside-avoid"
                          >
                            <div className="head flex justify-between gap-4 font-bold">
                              <span>{entry.a}</span>
                              <span className="whitespace-nowrap">{entry.d}</span>
                            </div>
                            {entry.s && <div>{entry.s}</div>}
                            {points.length > 0 && (
                              <ul className="mt-1 list-disc pl-[18px]">
                                {points.map((pt, i) => (
                                  <li key={i}>{pt}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              }
            )}

            {skillLines.length > 0 && (
              <>
                <h2
                  style={{
                    background: data.band || "#d5dde4",
                    margin: data.compact ? "10px 0 6px" : "18px 0 10px",
                  }}
                  className="px-5 py-1.5 text-[13px] font-bold uppercase"
                >
                  Key skills
                </h2>
                <div className="body px-5">
                  <ul
                    style={{ columns: 3 }}
                    className="skills m-0 list-disc pl-[18px]"
                  >
                    {skillLines.map((skill, idx) => (
                      <li key={idx}>{skill}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
            {certificationLines.length > 0 && (
              <>
                <h2
                  style={{
                    background: data.band || "#d5dde4",
                    margin: data.compact ? "10px 0 6px" : "18px 0 10px",
                  }}
                  className="px-5 py-1.5 text-[13px] font-bold uppercase"
                >
                  Certifications
                </h2>
                <div className="body px-5">
                  <ul className="m-0 list-disc pl-[18px]">
                    {certificationLines.map((cert, idx) => (
                      <li key={idx}>{cert}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
