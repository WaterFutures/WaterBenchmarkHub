"use strict";


const SOFTWARE_LICENSES = {
  "mit": "https://opensource.org/license/mit",
  "eupl1.2": "https://eur-lex.europa.eu/eli/dec_impl/2017/863/oj",
  "bsd3clause": "https://opensource.org/license/bsd-3-clause",
  "gplv3": "https://www.gnu.org/licenses/gpl-3.0.html",
};

// Other spellings, mapped to the keys above
const ALIASES = {
  "euplv1.2": "eupl1.2",
  "bsd3": "bsd3clause",
  "gpl3": "gplv3",
  "gpl3.0": "gplv3",
  "gplv3.0": "gplv3",
  "gpl3.0only": "gplv3",
  "gpl3.0orlater": "gplv3",
  "gpl3.0+": "gplv3",
  "gplv3+": "gplv3",
};


function ccLicenseUrl(license) {
  // Normalize: "`CC BY-NC 4.0`" -> "cc by-nc 4.0"
  const s = String(license).replace(/[`"']/g, "").trim().toLowerCase().replace(/\s+/g, " ");
  const base = "https://creativecommons.org";

  // Public domain tools
  if (/^cc[ -]?(0|zero)( 1\.0)?$/.test(s)) return `${base}/publicdomain/zero/1.0/`;
  if (/^(pdm|public domain mark)( 1\.0)?$/.test(s)) return `${base}/publicdomain/mark/1.0/`;

  // The six CC licenses; version defaults to 4.0 if omitted
  const match = s.match(/^cc[ -](by(?:[ -]nc)?(?:[ -](?:sa|nd))?)(?:[ -]([1-4]\.0|2\.5))?$/);
  if (!match) return null;

  const [, type, version = "4.0"] = match;
  let code = type.replace(/ /g, "-");
  if (code === "by-nc-nd" && version === "1.0") code = "by-nd-nc"; // 1.0 used this order

  return `${base}/licenses/${code}/${version}/`;
}


function licenseUrl(license) {
  // "BSD 3-Clause License" -> "bsd3clause"
  const key = String(license)
    .toLowerCase()
    .replace(/[`"']/g, "")
    .replace(/\blicen[cs]e\b/g, "")
    .replace(/[\s_-]/g, "");

  return SOFTWARE_LICENSES[ALIASES[key] ?? key] ?? ccLicenseUrl(license);
}
